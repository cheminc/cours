# Site de cours

Site statique : des fichiers HTML, sans base de données ni étape de fabrication.

## Ajouter une ressource

1. Déposer le fichier dans le dossier de la classe, par exemple `3e/fractions/index.html`.
2. Ajouter une ligne dans `site/catalogue.js`, le seul fichier à modifier. L'accueil et la page de la classe se mettent à jour seuls.
3. Si c'est une page web, coller juste après `<body>` les deux lignes du menu (adapter le nombre de `../`) :

       <script src="../../site/catalogue.js"></script>
       <script src="../../site/menu.js"></script>

Les PDF s'ouvrent dans un nouvel onglet, les pages web dans le même.

Les dessins de chaque classe sont dans `site/figures.js`.

La page de Terminale spé est un sommaire à rubriques (chapitres, Grand oral, DS, DM, automatismes, pour aller plus loin). Pour ajouter une ressource hors chapitres, donner `rubrique: "automatismes"`, par exemple, au groupe de ressources dans `site/catalogue.js`.

Le dépôt est public : n'y mettre aucun nom, note ou photo d'élève.

## Règles pour que le site reste déplaçable

- Liens internes toujours relatifs : `vecteurs/chapitre1/`, jamais `https://…github.io/…` ni `/cours/…`.
- Noms de dossiers sans accent ni espace. Attention aux majuscules : `terminaleSpe` et `terminalespe` sont deux dossiers différents.
- Ne pas renommer un dossier déjà donné aux élèves.

## Installer le site sur un serveur

Le site fonctionne à la racine d'un domaine comme dans un sous-dossier.

    git clone https://github.com/cheminc/cours /var/www/cours

Configuration nginx minimale (remplacer le nom de domaine) :

    server {
        listen 80;
        server_name cours.exemple.fr;
        root /var/www/cours;
        index index.html;
        location ~ /\.git { deny all; }
    }

Activer ensuite HTTPS, par exemple avec `certbot --nginx`.

Mise à jour automatique toutes les 10 minutes (crontab) :

    */10 * * * * git -C /var/www/cours pull --ff-only -q
