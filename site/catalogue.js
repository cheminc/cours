/* ─────────────────────────────────────────────────────────────
   LE SEUL FICHIER À MODIFIER pour ajouter un cours ou un exercice.

   Pour ajouter une ressource, copie une ligne { titre…, lien… }
   dans le bon chapitre et change les textes.

   - lien : chemin depuis la racine du site, SANS « / » au début
            et SANS https://… (c'est ce qui rend le site déplaçable).
            Un dossier se termine par « / », un fichier par .html ou .pdf.
            Seule exception : un document hébergé ailleurs, avec son adresse https://… complète.
   - description, ipad, corrige : facultatifs. « ipad » et « corrige »
            sont des chemins, comme « lien ».
   - une classe dont la liste « chapitres » est vide apparaît en gris
     sur l'accueil et devient cliquable dès la première ressource.
   - rubriques (facultatif) : la page de la classe devient un sommaire, et
     chaque rubrique a sa page, dans classe/dossier/index.html. Un chapitre
     va dans la rubrique « chapitres », sauf s'il porte rubrique: "ds", etc.
     Une rubrique vide est affichée « À venir ».
   ───────────────────────────────────────────────────────────── */
const CATALOGUE = [

  { dossier: "6e", niveau: "6e", matiere: "Physique-chimie", chapitres: []},

  { dossier: "3e", niveau: "3e", matiere: "Mathématiques", chapitres: [
    { titre: "Nombres rationnels", ressources: [
      { titre: "Cours, partie 1", lien: "3e/rationnels/Nombres_rationnels.pdf", ipad: "3e/rationnels/Nombres_rationnels_iPad.pdf" },
      { titre: "Fiche d'exercices", lien: "3e/rationnels/Exercices_rationnels.pdf", corrige: "3e/rationnels/Exercices_rationnels_corrige.pdf" },
    ]},
    { titre: "Théorème de Pythagore", ressources: [
      { titre: "Cours", description: "Le théorème et sa réciproque.", lien: "3e/pythagore/Pythagore_et_reciproque_de_Pythagore.pdf", ipad: "3e/pythagore/Pythagore_et_reciproque_de_Pythagore_iPad.pdf" },
      { titre: "Fiche d'exercices", lien: "3e/pythagore/Fiche_ex_pythagore.pdf", corrige: "3e/pythagore/Fiche_ex_pythagore_corrige.pdf" },
      { titre: "Plan de travail, sens direct", lien: "3e/pythagore/Plan_de_travail_sens_direct.pdf", ipad: "3e/pythagore/Plan_de_travail_sens_direct_iPad.pdf", corrige: "3e/pythagore/Plan_de_travail_sens_direct_corrige.pdf" },
      { titre: "Plan de travail, réciproque", lien: "3e/pythagore/Plan_de_travail_reciproque.pdf", ipad: "3e/pythagore/Plan_de_travail_reciproque_iPad.pdf", corrige: "3e/pythagore/Plan_de_travail_reciproque_corrige.pdf" },
    ]},
    { titre: "Calcul littéral", ressources: [
      { titre: "Cours", lien: "3e/calcul-litteral/Calcul_litteral.pdf", ipad: "3e/calcul-litteral/Calcul_litteral_iPad.pdf" },
      { titre: "Plan de travail", description: "Double distributivité.", lien: "3e/calcul-litteral/Plan_de_travail.pdf", ipad: "3e/calcul-litteral/Plan_de_travail_iPad.pdf", corrige: "3e/calcul-litteral/Plan_de_travail_corrige.pdf" },
      { titre: "Le programme de Jack", lien: "3e/calcul-litteral/Le_programme_de_Jack.pdf", corrige: "3e/calcul-litteral/Le_programme_de_Jack_corrige.pdf" },
      { titre: "Programme de calculs", lien: "3e/calcul-litteral/Programme_de_calculs.pdf", corrige: "3e/calcul-litteral/Programme_de_calculs_corrige.pdf" },
    ]},
    { titre: "Notion de fonction", ressources: [
      { titre: "Cours", lien: "3e/fonctions/cours_notion_de_fonction.pdf", ipad: "3e/fonctions/cours_notion_de_fonction_iPad.pdf" },
      { titre: "Fiche d'exercices", lien: "3e/fonctions/fiche_ex_fonctions.pdf", corrige: "3e/fonctions/fiche_ex_fonctions_corrige.pdf" },
    ]},
    { titre: "Probabilités", ressources: [
      { titre: "Cours", lien: "3e/probabilites/cours_probabilites.pdf", ipad: "3e/probabilites/cours_probabilites_iPad.pdf" },
      { titre: "Fiche d'exercices", lien: "3e/probabilites/fiche_ex_probabilites.pdf", corrige: "3e/probabilites/fiche_ex_probabilites_corrige.pdf" },
    ]},
    { titre: "Statistiques", ressources: [
      { titre: "Cours", description: "Moyenne, médiane, étendue, classes et histogrammes.", lien: "3e/statistiques/Sequence_06_Statistiques.pdf", ipad: "3e/statistiques/Sequence_06_Statistiques_iPad.pdf" },
      { titre: "Fiche d'exercices", description: "Neuf exercices, dont des exercices de brevet.", lien: "3e/statistiques/Fiche_ex_statistiques.pdf", corrige: "3e/statistiques/Fiche_ex_statistiques_corrige.pdf" },
    ]},
    { titre: "Scratch", ressources: [
      { titre: "Cours", lien: "3e/scratch/Scratch.pdf" },
    ]},
    { titre: "Devoirs surveillés", ressources: [
      { titre: "DS 1", lien: "3e/ds/DS1.pdf", corrige: "3e/ds/DS1_corrige.pdf" },
      { titre: "DS Scratch, sujet A", lien: "3e/ds/DS_Scratch_A.pdf", corrige: "3e/ds/DS_Scratch_A_corrige.pdf" },
      { titre: "DS Scratch, sujet B", lien: "3e/ds/DS_Scratch_B.pdf", corrige: "3e/ds/DS_Scratch_B_corrige.pdf" },
      { titre: "Brevet blanc", lien: "3e/ds/Brevet_blanc.pdf", corrige: "3e/ds/Brevet_blanc_corrige.pdf" },
    ]},
  ]},

  { dossier: "seconde", niveau: "2de", matiere: "Mathématiques", rubriques: [
    { dossier: "chapitres", titre: "Chapitres" },
    { dossier: "automatismes", titre: "Automatismes" },
    { dossier: "ds", titre: "Devoirs surveillés" },
  ], chapitres: [
    { titre: "Calcul littéral", ressources: [
      { titre: "Cours", lien: "seconde/calcul-litteral/Calcul_litteral.pdf", ipad: "seconde/calcul-litteral/Calcul_litteral_iPad.pdf" },
    ]},
    { titre: "Fractions, puissances et racines carrées", ressources: [
      { titre: "Cours", lien: "seconde/fractions/Fractions_puissances_racines.pdf", ipad: "seconde/fractions/Fractions_puissances_racines_iPad.pdf" },
    ]},
    { titre: "Translations et vecteurs, chapitre 1", ressources: [
      { titre: "Cours", lien: "seconde/vecteurs/Vecteurs_1.pdf", ipad: "seconde/vecteurs/Vecteurs_1_iPad.pdf" },
      { titre: "Atelier Vecteurs", description: "S'entraîner : translations, vecteurs égaux, milieu, somme et relation de Chasles.", lien: "vecteurs/chapitre1/" },
      { titre: "Correction de l'exercice 17", description: "Translations et milieux, correction animée pas à pas.", lien: "vecteurs/chapitre1/exercice17.html" },
    ]},
    { titre: "Nombres réels, chapitre 1", ressources: [
      { titre: "Cours", description: "Les ensembles de nombres.", lien: "seconde/nombres-reels/Nombres_reels_1.pdf" },
    ]},
    { titre: "Nombres réels, chapitre 2", ressources: [
      { titre: "Cours", description: "Intervalles et valeur absolue.", lien: "seconde/nombres-reels/Nombres_reels_2.pdf", ipad: "seconde/nombres-reels/Nombres_reels_2_iPad.pdf" },
    ]},
    { titre: "Notion de fonction", ressources: [
      { titre: "Cours", lien: "seconde/fonctions/Notion_de_fonction.pdf", ipad: "seconde/fonctions/Notion_de_fonction_iPad.pdf" },
    ]},
    { titre: "2026-2027", rubrique: "ds", ressources: [
      { titre: "DS 0, diagnostic", lien: "seconde/ds/DS0.pdf", corrige: "seconde/ds/DS0_corrige.pdf" },
      { titre: "DS 1, calcul littéral", lien: "seconde/ds/DS1.pdf", corrige: "seconde/ds/DS1_corrige.pdf" },
      { titre: "DS 1, rattrapage", lien: "seconde/ds/DS1_rattrapage.pdf", corrige: "seconde/ds/DS1_rattrapage_corrige.pdf" },
      { titre: "DS 2, fractions, puissances et racines", lien: "seconde/ds/DS2.pdf", corrige: "seconde/ds/DS2_corrige.pdf" },
      { titre: "DS 3, racines et vecteurs", lien: "seconde/ds/DS3.pdf", corrige: "seconde/ds/DS3_corrige.pdf" },
    ]},
    { titre: "Anciens DS", rubrique: "ds", ressources: []},
    { titre: "Automatismes", rubrique: "automatismes", ressources: [
      { titre: "Cahier de calcul, Seconde", description: "Un cahier pour s'entraîner au calcul en autonomie. Sur le site de Colas Bardavid.", lien: "https://colasbd.github.io/cdc-seconde/" },
      { titre: "MathALÉA", description: "Des exercices aux données aléatoires : choisir « Seconde » ou « Course aux nombres » dans le menu de gauche.", lien: "https://coopmaths.fr/alea/" },
      { titre: "Les Nombres maudits", description: "Un jeu de calcul mental à quatre niveaux, de la 6e à la 3e. Sur le site Mathix.", lien: "https://mathix.org/calcul_mental_nombres_maudits/" },
    ]},
  ]},

  { dossier: "snt", niveau: "2de", matiere: "SNT", chapitres: [
    { titre: "Réseau et Internet", ressources: [
      { titre: "Cours", lien: "snt/reseau/Reseau_et_Internet.pdf", ipad: "snt/reseau/Reseau_et_Internet_iPad.pdf" },
      { titre: "Atelier réseau", description: "L'application pour construire et tester un réseau.", lien: "snt/atelier-reseau/" },
      { titre: "Activités", description: "À faire avec l'Atelier réseau.", lien: "snt/reseau/Activites_Atelier_reseau.pdf", ipad: "snt/reseau/Activites_Atelier_reseau_iPad.pdf" },
      { titre: "Devoir surveillé", lien: "snt/reseau/DS_reseau.pdf", corrige: "snt/reseau/DS_reseau_corrige.pdf" },
    ]},
    { titre: "Python", ressources: [
      { titre: "L'essentiel en Python", lien: "snt/python/Essentiel_Python.pdf", ipad: "snt/python/Essentiel_Python_iPad.pdf" },
    ]},
  ]},

  { dossier: "premiereSpe", niveau: "1re", matiere: "Spécialité maths", chapitres: []},

  { dossier: "premiereTC", niveau: "1re", matiere: "Maths, tronc commun", chapitres: []},

  { dossier: "premiereES", niveau: "1re", matiere: "Enseignement scientifique", chapitres: [
    { titre: "La forme de la Terre", ressources: [
      { titre: "Cours", lien: "premiereES/terre/Forme_de_la_Terre.pdf" },
      { titre: "Activité 1, rotondité de la Terre", lien: "premiereES/terre/Activite_1.pdf", ipad: "premiereES/terre/Activite_1_iPad.pdf" },
    ]},
    { titre: "Le Soleil, notre source d'énergie", ressources: [
      { titre: "Cours", lien: "premiereES/soleil/Le_Soleil.pdf" },
    ]},
  ]},

  { dossier: "terminaleSpe", niveau: "Tle", matiere: "Spécialité maths", rubriques: [
    { dossier: "chapitres", titre: "Chapitres" },
    { dossier: "grand-oral", titre: "Grand oral" },
    { dossier: "ds", titre: "Devoirs surveillés" },
    { dossier: "dm", titre: "Devoirs maison" },
    { dossier: "automatismes", titre: "Automatismes" },
    { dossier: "pour-aller-plus-loin", titre: "Pour aller plus loin" },
  ], chapitres: [
    { titre: "Suites, chapitre 1", ressources: [
      { titre: "Cours", lien: "terminaleSpe/suites/Suites_1.pdf", ipad: "terminaleSpe/suites/Suites_1_iPad.pdf" },
    ]},
    { titre: "Limites de fonctions, chapitre 1", ressources: [
      { titre: "Cours", lien: "terminaleSpe/limites/Limites_1.pdf", ipad: "terminaleSpe/limites/Limites_1_iPad.pdf" },
    ]},
    { titre: "Dérivation", ressources: [
      { titre: "Cours", lien: "terminaleSpe/derivation/Derivation.pdf" },
    ]},
    { titre: "Continuité", ressources: [
      { titre: "Cours", lien: "terminaleSpe/continuite/Continuite.pdf", ipad: "terminaleSpe/continuite/Continuite_iPad.pdf" },
      { titre: "Fiche d'exercices", lien: "terminaleSpe/continuite/Exercices_continuite.pdf", corrige: "terminaleSpe/continuite/Exercices_continuite_corrige.pdf" },
    ]},
    { titre: "Convexité", ressources: [
      { titre: "Cours", lien: "terminaleSpe/convexite/Convexite.pdf", ipad: "terminaleSpe/convexite/Convexite_iPad.pdf" },
      { titre: "Si f″ > 0, alors f est convexe", description: "La démonstration animée, avec la fonction auxiliaire.", lien: "terminaleSpe/convexite/" },
    ]},
    { titre: "Vecteurs, droites et plans de l'espace", ressources: [
      { titre: "Cours", lien: "terminaleSpe/espace/cours_vecteurs_espace.pdf", ipad: "terminaleSpe/espace/cours_vecteurs_espace_iPad.pdf" },
      { titre: "Fiche d'exercices", lien: "terminaleSpe/espace/fiche_ex_vecteurs_espace.pdf", corrige: "terminaleSpe/espace/fiche_ex_vecteurs_espace_corrige.pdf" },
    ]},
    { titre: "Loi binomiale", ressources: [
      { titre: "Cours", lien: "terminaleSpe/loi-binomiale/Loi_binomiale.pdf", ipad: "terminaleSpe/loi-binomiale/Loi_binomiale_iPad.pdf" },
      { titre: "Fiche d'exercices", lien: "terminaleSpe/loi-binomiale/Exercices_loi_binomiale.pdf", corrige: "terminaleSpe/loi-binomiale/Exercices_loi_binomiale_corrige.pdf" },
      { titre: "La planche à débloquer", description: "Construire la planche de Galton étape par étape, en répondant aux questions.", lien: "terminaleSpe/loi-binomiale/" },
    ]},
    { titre: "Fonction logarithme népérien", ressources: [
      { titre: "Cours", lien: "terminaleSpe/logarithme/Logarithme.pdf", ipad: "terminaleSpe/logarithme/Logarithme_iPad.pdf" },
      { titre: "Fiche d'exercices", lien: "terminaleSpe/logarithme/Exercices_logarithme.pdf", corrige: "terminaleSpe/logarithme/Exercices_logarithme_corrige.pdf" },
    ]},
    { titre: "Limites de fonctions, chapitre 2", ressources: [
      { titre: "Cours", lien: "terminaleSpe/limites/Limites_2.pdf", ipad: "terminaleSpe/limites/Limites_2_iPad.pdf" },
      { titre: "Fiche d'exercices", lien: "terminaleSpe/limites/Exercices_limites_2.pdf", corrige: "terminaleSpe/limites/Exercices_limites_2_corrige.pdf" },
    ]},
    { titre: "Combinatoire et dénombrement", ressources: [
      { titre: "Cours", lien: "terminaleSpe/combinatoire/Combinatoire.pdf", ipad: "terminaleSpe/combinatoire/Combinatoire_iPad.pdf" },
      { titre: "Fiche d'exercices", lien: "terminaleSpe/combinatoire/Exercices_combinatoire.pdf", corrige: "terminaleSpe/combinatoire/Exercices_combinatoire_corrige.pdf" },
    ]},
    { titre: "Orthogonalité dans l'espace", ressources: [
      { titre: "Cours", lien: "terminaleSpe/espace/cours_orthogonalite_espace.pdf", ipad: "terminaleSpe/espace/cours_orthogonalite_espace_iPad.pdf" },
      { titre: "Fiche d'exercices", lien: "terminaleSpe/espace/fiche_ex_orthogonalite_espace.pdf", corrige: "terminaleSpe/espace/fiche_ex_orthogonalite_espace_corrige.pdf" },
    ]},
    { titre: "Suites, chapitre 2", ressources: [
      { titre: "Cours", lien: "terminaleSpe/suites/Suites_2.pdf", ipad: "terminaleSpe/suites/Suites_2_iPad.pdf" },
      { titre: "Fiche d'exercices", description: "Exercices type bac.", lien: "terminaleSpe/suites/Exercices_suites_2.pdf", corrige: "terminaleSpe/suites/Exercices_suites_2_corrige.pdf" },
    ]},
    { titre: "Primitives et équations différentielles", ressources: [
      { titre: "Cours", lien: "terminaleSpe/primitives/Primitives_equations_differentielles.pdf", ipad: "terminaleSpe/primitives/Primitives_equations_differentielles_iPad.pdf" },
      { titre: "Fiche d'exercices", lien: "terminaleSpe/primitives/Exercices_primitives_equations_differentielles.pdf", corrige: "terminaleSpe/primitives/Exercices_primitives_equations_differentielles_corrige.pdf" },
    ]},
    { titre: "Calcul intégral", ressources: [
      { titre: "Cours", lien: "terminaleSpe/integrales/Calcul_integral.pdf", ipad: "terminaleSpe/integrales/Calcul_integral_iPad.pdf" },
      { titre: "Fiche d'exercices", lien: "terminaleSpe/integrales/Exercices_calcul_integral.pdf", corrige: "terminaleSpe/integrales/Exercices_calcul_integral_corrige.pdf" },
    ]},
    { titre: "Représentations paramétriques et équations cartésiennes", ressources: [
      { titre: "Cours", lien: "terminaleSpe/espace/cours_representations_parametriques.pdf", ipad: "terminaleSpe/espace/cours_representations_parametriques_iPad.pdf" },
      { titre: "Fiche d'exercices", lien: "terminaleSpe/espace/fiche_ex_representations_parametriques.pdf", corrige: "terminaleSpe/espace/fiche_ex_representations_parametriques_corrige.pdf" },
    ]},
    { titre: "Fonctions trigonométriques", ressources: [
      { titre: "Cours", lien: "terminaleSpe/trigonometrie/cours_fonctions_trigonometriques.pdf", ipad: "terminaleSpe/trigonometrie/cours_fonctions_trigonometriques_iPad.pdf" },
      { titre: "Fiche d'exercices", lien: "terminaleSpe/trigonometrie/fiche_ex_fonctions_trigonometriques.pdf", corrige: "terminaleSpe/trigonometrie/fiche_ex_fonctions_trigonometriques_corrige.pdf" },
    ]},
    { titre: "Loi des grands nombres", ressources: [
      { titre: "Cours", lien: "terminaleSpe/loi-des-grands-nombres/Loi_des_grands_nombres.pdf", ipad: "terminaleSpe/loi-des-grands-nombres/Loi_des_grands_nombres_iPad.pdf" },
      { titre: "Fiche d'exercices", lien: "terminaleSpe/loi-des-grands-nombres/Exercices_loi_des_grands_nombres.pdf", corrige: "terminaleSpe/loi-des-grands-nombres/Exercices_loi_des_grands_nombres_corrige.pdf" },
    ]},
    { titre: "Devoirs maison", rubrique: "dm", ressources: [
      { titre: "DM 1", lien: "terminaleSpe/dm/DM1.pdf", corrige: "terminaleSpe/dm/DM1_corrige.pdf" },
      { titre: "DM 2", lien: "terminaleSpe/dm/DM2.pdf", corrige: "terminaleSpe/dm/DM2_corrige.pdf" },
      { titre: "DM 3", lien: "terminaleSpe/dm/DM3.pdf", corrige: "terminaleSpe/dm/DM3_corrige.pdf" },
      { titre: "DM 4", lien: "terminaleSpe/dm/DM4.pdf" },
      { titre: "DM 5", lien: "terminaleSpe/dm/DM_succession_epreuves.pdf" },
    ]},
    { titre: "2026-2027", rubrique: "ds", ressources: [
      { titre: "DS 1, suites, récurrence et limites", lien: "terminaleSpe/ds/DS1.pdf", corrige: "terminaleSpe/ds/DS1_corrige.pdf" },
      { titre: "DS 2, TVI, limites et dérivation", lien: "terminaleSpe/ds/DS2.pdf", corrige: "terminaleSpe/ds/DS2_corrige.pdf" },
      { titre: "DS 3, convexité", lien: "terminaleSpe/ds/DS3.pdf", corrige: "terminaleSpe/ds/DS3_corrige.pdf" },
      { titre: "Bac blanc, novembre 2026", lien: "terminaleSpe/ds/Bac_blanc.pdf", corrige: "terminaleSpe/ds/Bac_blanc_corrige.pdf" },
    ]},
    { titre: "Anciens DS", rubrique: "ds", ressources: [
      { titre: "DS 1, suites et limites de fonctions", description: "Octobre 2025. Corrigé des exercices 2 et 3.", lien: "terminaleSpe/ds/anciens/DS1_2025.pdf", corrige: "terminaleSpe/ds/anciens/DS1_2025_corrige.pdf" },
      { titre: "DS 1 bis, suites et limites de fonctions", description: "Octobre 2025.", lien: "terminaleSpe/ds/anciens/DS1bis_2025.pdf", corrige: "terminaleSpe/ds/anciens/DS1bis_2025_corrige.pdf" },
      { titre: "Bac blanc, novembre 2025", description: "Suites, limites et dérivation.", lien: "terminaleSpe/ds/anciens/Bac_blanc_2025_11.pdf", corrige: "terminaleSpe/ds/anciens/Bac_blanc_2025_11_corrige.pdf" },
      { titre: "DS 2, TVI et convexité", description: "Décembre 2025.", lien: "terminaleSpe/ds/anciens/DS2_2025.pdf" },
      { titre: "DS 3, géométrie dans l'espace", description: "Janvier 2026.", lien: "terminaleSpe/ds/anciens/DS3_2025.pdf" },
      { titre: "Bac blanc, novembre 2024", description: "Suites, limites et convexité.", lien: "terminaleSpe/ds/anciens/Bac_blanc_2024_11.pdf" },
      { titre: "Bac blanc, janvier 2025", description: "Logarithme, loi binomiale, convexité et espace.", lien: "terminaleSpe/ds/anciens/Bac_blanc_2025_01.pdf" },
      { titre: "Bac blanc, avril 2025", description: "Probabilités, logarithme, suites, espace et équation différentielle.", lien: "terminaleSpe/ds/anciens/Bac_blanc_2025_04.pdf" },
    ]},
    { titre: "Grand oral", rubrique: "grand-oral", ressources: [
      { titre: "L'épreuve : règles, grille indicative et sites utiles", description: "Les règles de la session 2027.", lien: "terminaleSpe/grand-oral/" },
      { titre: "Idées de problématiques", description: "Des questions présentées par d'anciens candidats, classées par thème.", lien: "terminaleSpe/grand-oral/problematiques.html" },
    ]},
    { titre: "Automatismes", rubrique: "automatismes", ressources: [
      { titre: "Cahier de calcul, Première spé", description: "1 445 calculs corrigés, pour revoir le programme de Première. Sur le site de Colas Bardavid.", lien: "https://colasbd.github.io/cdc-lycee-premiere/" },
      { titre: "Cahier de calcul, Terminale spé", description: "1 515 calculs corrigés. Sur le site de Colas Bardavid : choisir ensuite « Terminale ».", lien: "https://colasbd.github.io/cdc-lycee/" },
    ]},
    { titre: "Pour aller plus loin", rubrique: "pour-aller-plus-loin", ressources: [
      { titre: "Du lycée aux CPGE scientifiques", description: "Le polycopié des lycées Louis-le-Grand et Henri-IV pour préparer l'entrée en prépa. Corrigé rédigé par un collectif d'élèves, sur le site Wikiprépa.", lien: "https://www.louislegrand.fr/wp-content/uploads/2022/02/EXOS-TERMINALE3-3-AVECDESSIN-2.pdf", corrige: "https://wikiprepa.fr/wp-content/uploads/Correction_Poly_Transition_Prepa_LLG_H4.pdf" },
    ]},
  ]},

  { dossier: "terminaleES", niveau: "Tle", matiere: "Enseignement scientifique", chapitres: [
    { titre: "Outils mathématiques", ressources: [
      { titre: "Fiche", lien: "terminaleES/outils/Outils_mathematiques.pdf", ipad: "terminaleES/outils/Outils_mathematiques_iPad.pdf" },
    ]},
    { titre: "Énergie, choix de développement et futur climatique", ressources: [
      { titre: "Cours", lien: "terminaleES/energie/Energie_et_climat.pdf" },
      { titre: "Activité 1, qu'est-ce que l'énergie ?", lien: "terminaleES/energie/Activite_1.pdf", ipad: "terminaleES/energie/Activite_1_iPad.pdf", corrige: "terminaleES/energie/Activite_1_corrige.pdf" },
      { titre: "Activité 2, énergie et puissance", lien: "terminaleES/energie/Activite_2.pdf", ipad: "terminaleES/energie/Activite_2_iPad.pdf", corrige: "terminaleES/energie/Activite_2_corrige.pdf" },
      { titre: "Activité 3, bilan énergétique", lien: "terminaleES/energie/Activite_3.pdf", ipad: "terminaleES/energie/Activite_3_iPad.pdf", corrige: "terminaleES/energie/Activite_3_corrige.pdf" },
      { titre: "Activité 4, émissions de CO₂", lien: "terminaleES/energie/Activite_4.pdf", ipad: "terminaleES/energie/Activite_4_iPad.pdf", corrige: "terminaleES/energie/Activite_4_corrige.pdf" },
      { titre: "Activité 5, empreinte carbone", lien: "terminaleES/energie/Activite_5.pdf", ipad: "terminaleES/energie/Activite_5_iPad.pdf", corrige: "terminaleES/energie/Activite_5_corrige.pdf" },
    ]},
    { titre: "Deux siècles d'énergie électrique", ressources: [
      { titre: "Cours", lien: "terminaleES/electricite/Energie_electrique.pdf" },
      { titre: "Activité 1, de l'induction à l'alternateur", lien: "terminaleES/electricite/Activite_1.pdf", ipad: "terminaleES/electricite/Activite_1_iPad.pdf", corrige: "terminaleES/electricite/Activite_1_corrige.pdf" },
      { titre: "Activité 2, caractéristiques et rendement d'un alternateur", lien: "terminaleES/electricite/Activite_2.pdf", ipad: "terminaleES/electricite/Activite_2_iPad.pdf", corrige: "terminaleES/electricite/Activite_2_corrige.pdf" },
    ]},
  ]},

];
