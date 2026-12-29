/* Construit l'accueil et les pages de classe à partir de catalogue.js.
   La racine du site est déduite de l'adresse de ce script : aucun nom de
   domaine ni de dossier n'est écrit en dur. */
(() => {
  const racine = new URL("../", document.currentScript.src);
  const NIVEAUX = ["6e", "5e", "4e", "3e", "2de", "1re", "Tle"];
  const NOMS = { "6e": "Sixième", "5e": "Cinquième", "4e": "Quatrième", "3e": "Troisième",
                 "2de": "Seconde", "1re": "Première", "Tle": "Terminale" };

  function adresse(lien) {
    const u = new URL(lien, racine);
    // Ouvert depuis un disque ou une clé USB, un dossier n'affiche pas son index.
    if (u.protocol === "file:" && u.pathname.endsWith("/")) u.pathname += "index.html";
    return u.href;
  }
  function el(balise, attributs = {}, ...enfants) {
    const e = document.createElement(balise);
    for (const [k, v] of Object.entries(attributs)) e.setAttribute(k, v);
    e.append(...enfants);
    return e;
  }
  const nombre = c => c.chapitres.reduce((n, ch) => n + ch.ressources.length, 0);

  function accueil(main) {
    const axe = el("ol", { class: "axe" });
    for (const n of NIVEAUX) {
      const classes = CATALOGUE.filter(c => c.niveau === n);
      const grad = el("li", { class: classes.length ? "grad" : "grad vide" });
      if (classes.length) {
        grad.append(el("h2", { "aria-label": NOMS[n] }, n));
        const liste = el("ul");
        for (const c of classes) {
          const k = nombre(c);
          liste.append(el("li", {}, k
            ? el("a", { href: adresse(c.dossier + "/") }, c.matiere,
                el("small", {}, k + (k > 1 ? " ressources" : " ressource")))
            : el("span", { class: "attente" }, c.matiere, el("small", {}, "rien en ligne"))));
        }
        grad.append(liste);
      } else grad.setAttribute("aria-hidden", "true");
      axe.append(grad);
    }
    main.append(el("h1", {}, "Choisis ta classe"), axe);
  }

  function classe(main, dossier) {
    const c = CATALOGUE.find(x => x.dossier === dossier);
    const retour = el("a", { class: "retour", href: adresse("./") }, "Toutes les classes");
    if (!c) { main.append(retour, el("h1", {}, "Classe introuvable")); return; }
    document.title = c.matiere + ", " + NOMS[c.niveau];
    main.append(retour, el("h1", {}, NOMS[c.niveau]), el("p", { class: "matiere" }, c.matiere));
    if (!nombre(c)) main.append(el("p", {}, "Rien n'est encore en ligne pour cette classe."));
    for (const ch of c.chapitres) {
      const liste = el("ul", { class: "ressources" });
      for (const r of ch.ressources)
{
        const li = el("li", {}, el("a", { class: "principal", href: adresse(r.lien) }, r.titre));
        if (r.description) li.append(el("p", {}, r.description));
        const plus = el("p", { class: "plus" });
        for (const [cle, texte] of [["ipad", "Version iPad à remplir"], ["corrige", "Corrigé"]])
          if (r[cle]) plus.append(el("a", { href: adresse(r[cle]), "aria-label": texte + " : " + r.titre + ", " + ch.titre }, texte));
        if (plus.childElementCount) li.append(plus);
        liste.append(li);
      }
      main.append(el("section", {}, el("h2", {}, ch.titre), liste));
    }
  }

  const main = document.querySelector("main");
  const dossier = document.body.dataset.classe;
  dossier ? classe(main, dossier) : accueil(main);
})();
