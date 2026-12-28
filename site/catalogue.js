/* ─────────────────────────────────────────────────────────────
   LE SEUL FICHIER À MODIFIER pour ajouter un cours ou un exercice.

   Pour ajouter une ressource, copie une ligne { titre…, lien… }
   dans le bon chapitre et change les textes.

   - lien : chemin depuis la racine du site, SANS « / » au début
            et SANS https://… (c'est ce qui rend le site déplaçable).
            Un dossier se termine par « / », un fichier par .html ou .pdf.
   - une classe dont la liste « chapitres » est vide apparaît en gris
     sur l'accueil et devient cliquable dès la première ressource.
   ───────────────────────────────────────────────────────────── */
const CATALOGUE = [

  { dossier: "6e", niveau: "6e", matiere: "Physique-chimie", chapitres: [] },

  { dossier: "3e", niveau: "3e", matiere: "Mathématiques", chapitres: [
    { titre: "Statistiques", ressources: [
      { titre: "Cours",
        description: "Moyenne, médiane, étendue, classes et histogrammes (PDF à imprimer).",
        lien: "3e/statistiques/Sequence_06_Statistiques.pdf" },
      { titre: "Cours pour iPad",
        description: "Le même cours, avec des zones à remplir (PDF).",
        lien: "3e/statistiques/Sequence_06_Statistiques_iPad.pdf" },
      { titre: "Fiche d'exercices",
        description: "Neuf exercices, dont des exercices de brevet (PDF).",
        lien: "3e/statistiques/Fiche_ex_statistiques.pdf" },
    ]},
  ]},

  { dossier: "seconde", niveau: "2de", matiere: "Mathématiques", chapitres: [
    { titre: "Translations et vecteurs", ressources: [
      { titre: "Atelier Vecteurs",
        description: "S'entraîner : translations, vecteurs égaux, milieu, somme et relation de Chasles.",
        lien: "vecteurs/chapitre1/" },
      { titre: "Correction de l'exercice 17",
        description: "Translations et milieux, correction animée pas à pas.",
        lien: "vecteurs/chapitre1/exercice17.html" },
    ]},
    { titre: "Notion de fonction", ressources: [
      { titre: "Cours",
        description: "Le cours du chapitre (PDF à imprimer).",
        lien: "seconde/fonctions/Notion_de_fonction.pdf" },
      { titre: "Cours pour iPad",
        description: "Le même cours, avec des zones à remplir (PDF).",
        lien: "seconde/fonctions/Notion_de_fonction_iPad.pdf" },
    ]},
  ]},

  { dossier: "snt", niveau: "2de", matiere: "SNT", chapitres: [] },

  { dossier: "premiereSpe", niveau: "1re", matiere: "Spécialité maths", chapitres: [] },

  { dossier: "premiereTC", niveau: "1re", matiere: "Maths, tronc commun", chapitres: [] },

  { dossier: "premiereES", niveau: "1re", matiere: "Enseignement scientifique", chapitres: [] },

  { dossier: "terminaleSpe", niveau: "Tle", matiere: "Spécialité maths", chapitres: [
    { titre: "Convexité", ressources: [
      { titre: "Si f″ > 0, alors f est convexe",
        description: "La démonstration animée, avec la fonction auxiliaire.",
        lien: "terminaleSpe/convexite/" },
    ]},
    { titre: "Loi binomiale", ressources: [
      { titre: "La planche à débloquer",
        description: "Construire la planche de Galton étape par étape, en répondant aux questions.",
        lien: "terminaleSpe/loi-binomiale/" },
    ]},
  ]},

  { dossier: "terminaleES", niveau: "Tle", matiere: "Enseignement scientifique", chapitres: [] },

];
