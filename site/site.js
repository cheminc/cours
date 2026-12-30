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
  // Les PDF et les autres sites s'ouvrent dans un nouvel onglet, les pages du site dans le même.
  const onglet = lien => lien.endsWith(".pdf") || /^https?:/.test(lien) ? { target: "_blank", rel: "noopener" } : {};
  function figure(dossier) {
    const f = el("div", { class: "figure" });
    f.innerHTML = FIGURES[dossier] || "";
    return f;
  }
  const nombre = c => c.chapitres.reduce((n, ch) => n + ch.ressources.length, 0);

  // Menu en haut de page ; menu.js y ajoute la liste des classes.
  // « parent » : [texte, adresse] de la page de la classe, sur une page de rubrique.
  function menu(ici, parent) {
    const nav = el("nav", { class: "menu", "aria-label": "Menu du site" });
    nav.append(el("a", ici ? { href: adresse("./") } : { href: adresse("./"), "aria-current": "page" }, "Accueil"));
    if (parent) nav.append(el("a", { href: parent[1] }, parent[0]));
    if (ici) nav.append(el("a", { href: location.pathname, "aria-current": "page" }, ici));
    return nav;
  }

  function accueil(main) {
    document.body.classList.add("sommaire");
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

  const chapitresDe = (c, rubrique) => c.chapitres.filter(ch => (ch.rubrique || "chapitres") === rubrique);

  // Sommaire d'une classe à rubriques : une planche par rubrique.
  function sommaire(c) {
    const grille = el("ul", { class: "planches" });
    for (const r of c.rubriques) {
      const chs = chapitresDe(c, r.dossier), k = chs.reduce((n, ch) => n + ch.ressources.length, 0);
      const compte = !k ? "À venir" : r.dossier === "chapitres" ? chs.length + (chs.length > 1 ? " chapitres" : " chapitre")
        : k + (k > 1 ? " ressources" : " ressource");
      const contenu = [figure("rubrique/" + r.dossier),
        el("div", { class: "legende" }, el("h2", {}, r.titre), el("p", {}, el("em", {}, compte)))];
      grille.append(el("li", {}, k ? el("a", { href: adresse(c.dossier + "/" + r.dossier + "/") }, ...contenu)
        : el("div", { class: "vide" }, ...contenu)));
    }
    return grille;
  }

  function classe(main, dossier, cle) {
    const c = CATALOGUE.find(x => x.dossier === dossier);
    const rubrique = c && cle && c.rubriques.find(r => r.dossier === cle);
    const nomClasse = c && NOMS[c.niveau] + " " + (c.matiere === "SNT" ? "SNT" : c.matiere.toLowerCase()
      .replace("spécialité", "spé").replace("mathématiques", "maths").replace("enseignement scientifique", "ens. sci."));
    const retour = rubrique ? menu(rubrique.titre, [nomClasse, adresse(dossier + "/")]) : menu(nomClasse);
    if (!c) { main.append(retour, el("h1", {}, "Classe introuvable")); return; }
    document.title = (rubrique ? rubrique.titre + ", " : "") + c.matiere + ", " + NOMS[c.niveau];
    main.append(retour, el("header", {}, rubrique
      ? el("h1", {}, rubrique.titre, el("small", {}, NOMS[c.niveau] + ", " + c.matiere.toLowerCase()))
      : el("h1", {}, NOMS[c.niveau], el("small", {}, c.matiere)), figure(rubrique ? "rubrique/" + cle : dossier)));
    if (c.rubriques && !rubrique) { document.body.classList.add("sommaire"); main.append(sommaire(c)); return; }
    const chapitres = rubrique ? chapitresDe(c, cle) : c.chapitres;
    if (rubrique && !chapitres.length) main.append(el("p", {}, "Rien n'est encore en ligne dans cette rubrique."));
    if (!nombre(c)) main.append(el("p", {}, "Rien n'est encore en ligne pour cette classe."));
    const table = el("div", { class: "table" });
    let n = 0;
    for (const ch of chapitres) {
      // Les devoirs ne sont pas des chapitres : ils ne sont pas numérotés.
      const num = (rubrique && cle !== "chapitres") || /^(Devoirs|Brevet|Bac|Grand oral)/.test(ch.titre) ? "" : (ROMAINS[n++] || n) + ". ";
      const liste = el("ul");
      if (!ch.ressources.length) liste.append(el("li", {}, el("p", { class: "vide" }, "À venir.")));
      for (const r of ch.ressources) {
        const versions = el("span", { class: "versions" });
        for (const [cle, texte] of [["ipad", "Version formulaire"], ["corrige", "Corrigé"]])
          if (r[cle]) versions.append(el("a", { class: "plus", href: adresse(r[cle]), ...onglet(r[cle]),
            "aria-label": texte + " : " + r.titre + ", " + ch.titre }, texte));
        if (!versions.childElementCount)
          versions.append(el("span", { class: "genre" }, r.lien.endsWith(".pdf") ? "PDF" : /^https?:/.test(r.lien) ? "Autre site" : "Page web"));
        const li = el("li", {}, el("div", { class: "ligne" },
          // Espace insécable avant ? ! : ; pour ne pas les isoler en début de ligne.
          el("a", { class: "principal", href: adresse(r.lien), ...onglet(r.lien) }, r.titre.replace(/ ([?!:;])/g, "\u00a0$1")),
          el("span", { class: "points", "aria-hidden": "true" }), versions));
        if (r.description) li.append(el("p", {}, r.description));
        liste.append(li);
      }
      // Le titre de la page suffit quand la rubrique porte le même nom que son seul groupe.
      const seul = rubrique && chapitres.length === 1 && ch.titre === rubrique.titre;
      if (seul) table.classList.add("seule");
      table.append(el("section", {}, ...(seul ? [] : [el("h2", {}, el("span", {}, num), ch.titre)]), liste));
    }
    main.append(table);
  }

  const main = document.querySelector("main");
  const dossier = document.body.dataset.classe;
  dossier ? classe(main, dossier, document.body.dataset.rubrique) : accueil(main);
})();
