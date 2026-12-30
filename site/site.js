/* Construit l'accueil et les pages de classe à partir de catalogue.js et
   figures.js. La racine du site est déduite de l'adresse de ce script :
   aucun nom de domaine ni de dossier n'est écrit en dur. */
(() => {
  const racine = new URL("../", document.currentScript.src);
  const NOMS = { "6e": "Sixième", "5e": "Cinquième", "4e": "Quatrième", "3e": "Troisième",
                 "2de": "Seconde", "1re": "Première", "Tle": "Terminale" };
  const ROMAINS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII",
                   "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];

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
  // Les PDF s'ouvrent dans un nouvel onglet, les pages web dans le même.
  const onglet = lien => lien.endsWith(".pdf") ? { target: "_blank", rel: "noopener" } : {};
  function figure(dossier) {
    const f = el("div", { class: "figure" });
    f.innerHTML = FIGURES[dossier] || "";
    return f;
  }
  const nombre = c => c.chapitres.reduce((n, ch) => n + ch.ressources.length, 0);

  // Menu en haut de page ; menu.js y ajoute la liste des classes.
  function menu(ici) {
    const nav = el("nav", { class: "menu", "aria-label": "Menu du site" });
    nav.append(el("a", ici ? { href: adresse("./") } : { href: adresse("./"), "aria-current": "page" }, "Accueil"));
    if (ici) nav.append(el("a", { href: location.pathname, "aria-current": "page" }, ici));
    return nav;
  }

  function accueil(main) {
    const grille = el("ul", { class: "planches" });
    for (const c of CATALOGUE.filter(nombre)) {
      const k = nombre(c);
      grille.append(el("li", {}, el("a", { href: adresse(c.dossier + "/") },
        figure(c.dossier),
        el("div", { class: "legende" }, el("h2", {}, NOMS[c.niveau]),
          el("p", {}, el("span", {}, c.matiere), el("em", {}, k + (k > 1 ? " ressources" : " ressource")))))));
    }
    main.append(menu(), el("h1", {}, "Mathématiques et sciences"), grille);
    const vides = CATALOGUE.filter(c => !nombre(c));
    if (vides.length) main.append(el("p", { class: "avenir" },
      "À venir : " + vides.map(c => (c.matiere === "SNT" ? c.matiere : c.matiere.toLowerCase()) + " en " + NOMS[c.niveau].toLowerCase()).join(" ; ") + "."));
  }

  function classe(main, dossier) {
    const c = CATALOGUE.find(x => x.dossier === dossier);
    const retour = menu(c && NOMS[c.niveau] + " " + (c.matiere === "SNT" ? "SNT" : c.matiere.toLowerCase()
      .replace("spécialité", "spé").replace("mathématiques", "maths").replace("enseignement scientifique", "ens. sci.")));
    if (!c) { main.append(retour, el("h1", {}, "Classe introuvable")); return; }
    document.title = c.matiere + ", " + NOMS[c.niveau];
    main.append(retour, el("header", {},
      el("h1", {}, NOMS[c.niveau], el("small", {}, c.matiere)), figure(dossier)));
    if (!nombre(c)) main.append(el("p", {}, "Rien n'est encore en ligne pour cette classe."));
    const table = el("div", { class: "table" });
    let n = 0;
    for (const ch of c.chapitres) {
      // Les devoirs ne sont pas des chapitres : ils ne sont pas numérotés.
      const num = /^(Devoirs|Brevet|Bac|Grand oral)/.test(ch.titre) ? "" : (ROMAINS[n++] || n) + ". ";
      const liste = el("ul");
      for (const r of ch.ressources) {
        const versions = el("span", { class: "versions" });
        for (const [cle, texte] of [["ipad", "Version formulaire"], ["corrige", "Corrigé"]])
          if (r[cle]) versions.append(el("a", { class: "plus", href: adresse(r[cle]), ...onglet(r[cle]),
            "aria-label": texte + " : " + r.titre + ", " + ch.titre }, texte));
        if (!versions.childElementCount)
          versions.append(el("span", { class: "genre" }, r.lien.endsWith(".pdf") ? "PDF" : "Page web"));
        const li = el("li", {}, el("div", { class: "ligne" },
          // Espace insécable avant ? ! : ; pour ne pas les isoler en début de ligne.
          el("a", { class: "principal", href: adresse(r.lien), ...onglet(r.lien) }, r.titre.replace(/ ([?!:;])/g, "\u00a0$1")),
          el("span", { class: "points", "aria-hidden": "true" }), versions));
        if (r.description) li.append(el("p", {}, r.description));
        liste.append(li);
      }
      table.append(el("section", {}, el("h2", {}, el("span", {}, num), ch.titre), liste));
    }
    main.append(table);
  }

  const main = document.querySelector("main");
  const dossier = document.body.dataset.classe;
  dossier ? classe(main, dossier) : accueil(main);
})();
