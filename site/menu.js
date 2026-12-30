/* Menu des pages web : Accueil, page de la classe, autres classes.
   À placer juste après <body>, avec catalogue.js avant lui :
     <script src="…/site/catalogue.js"></script>
     <script src="…/site/menu.js"></script>
   La classe est retrouvée d'après le lien de la page dans catalogue.js.
   Si la page a déjà un <nav class="menu">, seule la liste des classes y est ajoutée.
   Le menu est isolé (shadow DOM) : il ne change pas le style de la page. */
(() => {
  const racine = new URL("../", document.currentScript.src);
  const NOMS = { "6e": "Sixième", "5e": "Cinquième", "4e": "Quatrième", "3e": "Troisième",
                 "2de": "Seconde", "1re": "Première", "Tle": "Terminale" };
  const nom = c => NOMS[c.niveau] + ", " + (c.matiere === "SNT" ? "SNT" : c.matiere.toLowerCase());
  const court = c => NOMS[c.niveau] + " " + (c.matiere === "SNT" ? "SNT" : c.matiere.toLowerCase()
    .replace("spécialité", "spé").replace("mathématiques", "maths").replace("enseignement scientifique", "ens. sci."));
  const adresse = lien => {
    const u = new URL(lien, racine);
    if (u.protocol === "file:" && u.pathname.endsWith("/")) u.pathname += "index.html";
    return u.href;
  };
  const chemin = decodeURI(location.pathname).slice(decodeURI(racine.pathname).length).replace(/index\.html$/, "");
  const liens = c => c.chapitres.flatMap(h => h.ressources.map(r => r.lien));
  const ici = CATALOGUE.find(c => liens(c).includes(chemin)) ||
              CATALOGUE.find(c => chemin && liens(c).some(l => l.startsWith(chemin))) ||
              CATALOGUE.find(c => chemin.startsWith(c.dossier + "/"));
  // Classe à rubriques : la rubrique de la page, pour y revenir directement.
  const chapitre = ici && ici.chapitres.find(h => h.ressources.some(r => r.lien === chemin));
  const rubrique = chapitre && (ici.rubriques || []).find(r => r.dossier === (chapitre.rubrique || "chapitres"));

  const police = new FontFace("Old Standard TT", `url("${new URL("site/polices/old-standard-tt-latin-400-normal.woff2", racine)}")`);
  document.fonts.add(police); police.load().catch(() => {});

  function lien(texte, href, actuel) {
    const a = document.createElement("a");
    a.href = href; a.textContent = texte;
    if (actuel) a.className = "ici";
    return a;
  }
  function classes() {
    const d = document.createElement("details"), s = document.createElement("summary"), l = document.createElement("div");
    s.innerHTML = "<span>Toutes les classes</span><b>Classes</b>"; l.className = "liste";
    for (const c of CATALOGUE) if (liens(c).length) l.append(lien(nom(c), adresse(c.dossier + "/"), c === ici));
    d.append(s, l);
    // La liste s'ouvre vers la gauche, ou vers la droite s'il n'y a pas la place.
    d.addEventListener("toggle", () => { l.classList.remove("droite"); if (d.open && l.getBoundingClientRect().left < 0) l.classList.add("droite"); });
    addEventListener("pointerdown", e => { if (!e.composedPath().includes(d)) d.open = false; }, true);
    d.addEventListener("keydown", e => { if (e.key === "Escape") { d.open = false; s.focus(); e.stopPropagation(); } });
    return d;
  }
  const STYLE = `
    :host{all:initial;display:block;flex:none;position:relative;z-index:1000;color-scheme:light}
    :host([dans-menu]){display:inline-block}
    nav{display:flex;align-items:center;gap:0 24px;height:40px;box-sizing:border-box;padding:0 16px;background:#fff;color:#111;border-bottom:1px solid #111}
    nav,details{font:400 17px/1.2 "Old Standard TT",Georgia,"Times New Roman",serif}
    :host([dans-menu]) details{font-size:1.1875rem}
    a,summary{color:#111;white-space:nowrap;padding:10px 0;text-underline-offset:.18em;cursor:pointer}
    a:hover,summary:hover{color:#b3201b}
    a:focus-visible,summary:focus-visible{outline:3px solid #b3201b;outline-offset:-1px}
    b{display:none;font-weight:400}
    details{position:relative}
    summary{list-style:none}summary::-webkit-details-marker{display:none}
    summary::after{content:"";display:inline-block;margin-left:7px;vertical-align:.15em;border:5px solid transparent;border-top-color:currentColor;border-bottom:0}
    .liste{position:absolute;right:0;top:100%;background:#fff;border:1px solid #111;padding:4px 0;max-height:calc(100vh - 70px);overflow:auto}
    .liste.droite{left:0;right:auto}
    .liste a{display:block;padding:10px 18px}
    .liste .ici{color:#b3201b}
    @media(max-width:560px){details{position:static}:host([dans-menu]){position:static}.liste{left:0;right:0}summary span{display:none}b{display:inline}nav{gap:0 14px;padding:0 10px;font-size:16px}:host([dans-menu]) details{font-size:1.05rem}}
    @media print{:host{display:none}}`;

  const hote = document.createElement("div"), ombre = hote.attachShadow({ mode: "open" });
  const style = document.createElement("style"); style.textContent = STYLE;
  const existant = document.querySelector("nav.menu");
  if (existant) {
    hote.setAttribute("dans-menu", "");
    ombre.append(style, classes());
    existant.append(hote);
  } else {
    const nav = document.createElement("nav"); nav.setAttribute("aria-label", "Menu du site");
    nav.append(lien("Accueil", adresse("./")));
    if (ici) nav.append(lien(court(ici), adresse(ici.dossier + "/")));
    if (rubrique) nav.append(lien(rubrique.titre, adresse(ici.dossier + "/" + rubrique.dossier + "/")));
    nav.append(classes());
    ombre.append(style, nav);
    document.body.prepend(hote);
    // Pour les pages en plein écran : hauteur à retirer de 100vh.
    document.documentElement.style.setProperty("--menu-site", "40px");
  }
})();
