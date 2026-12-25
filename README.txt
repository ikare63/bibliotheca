BIBLIOTHECA 1.0 — Bibliothèque de recherche
=========================================

Application web statique, sans dépendance, sans compte utilisateur ni serveur
de données. Interface en français, adaptée aux écrans portrait et paysage.

INSTALLATION SUR LA TABLETTE (GitHub Pages)
1. Décompresser l'archive.
2. Créer un dépôt GitHub nommé bibliotheca (ou un nom de votre choix).
3. Déposer le CONTENU du dossier bibliotheca à la racine du dépôt :
   index.html, style.css, app.js, seed.js, manifest.webmanifest, sw.js, icons/.
4. Dans Settings > Pages, choisir Deploy from a branch, main, / (root).
5. Après publication, ouvrir l'adresse HTTPS du site dans Chrome sur Android.
6. Ouvrir le menu Chrome et choisir Installer l'application / Ajouter à l'écran
   d'accueil. Selon la version de Chrome, le libellé et le mode d'installation
   peuvent varier. Charger le site une première fois en ligne.
   Les pages de Bibliotheca seront alors mises en cache pour l'usage hors ligne.

Ne jamais déposer une sauvegarde JSON privée ni des pièces jointes dans un dépôt
public. Les données saisies dans l'application ne sont pas envoyées au dépôt.

TEST LOCAL SUR ORDINATEUR
Depuis le dossier bibliotheca, lancer par exemple :
  python -m http.server 8000
Ouvrir http://localhost:8000. Un double-clic sur index.html ne garantit ni
le stockage local ni l'installation PWA. HTTPS ou localhost est recommandé.

FONCTIONS
- Références : livres, articles, presse, cartes, sites, archives ; auteur, titre,
  date, pages, éditeur, institution, cote, URL, notes, citations et pièces jointes
  PDF/JPEG/PNG/WebP/GIF (15 Mo maximum par fichier).
- Cotes : recherche par cote, commune, type, année incluse dans l'intervalle,
  institution, projet, statut. Les dates inconnues sont exclues du filtre année.
- Institutions : fiches, contacts et liens vers les catalogues.
- Consultations : ajout depuis les cotes, saisie manuelle, cases à cocher,
  impression ou enregistrement PDF via le navigateur.
- Projets : Anatomie d’une vie, Visages de la Grande Guerre, Histoire locale,
  GénéaIkare ; ajout de nouveaux projets dans Données.
- Exports : JSON (bibliothèque complète), CSV (résultats filtrés), BibTeX.
  Pour importer un inventaire de cotes : utiliser le modèle CSV dans Données.
  En-têtes et identifiant institution (ex. AD42). Virgule ou point-virgule.
  Les doublons exacts sont ignorés et les lignes invalides signalées.
- Restauration : importer une sauvegarde JSON remplace la base actuelle.
  Exporter d'abord la base du second appareil si elle comporte des données.

BASE INITIALE
9 institutions et ressources documentaires françaises ; coordonnées partielles
issues notamment des sites du Département de la Loire, de la Ville de Lyon,
des Archives historiques du diocèse de Lyon, de Mémo Roanne, de Roannais
Agglomération, des Archives nationales et de Gallica.
La source de chaque institution est indiquée dans sa fiche lorsqu'elle a été
retrouvée. Vérifier les coordonnées avant une visite.

22 entrées de répertoire dont 21 repères avec cotes issus du récapitulatif de
travail AD42 du 24/12/2026, et une recherche BMS 1765 à compléter.
Tous les repères archivistiques sont étiquetés « À vérifier » ou « À identifier » :
le récapitulatif n'est pas un inventaire officiel. La cote BMS exacte de
Saint-Just-la-Pendue en 1765 n’a pas pu être confirmée ; aucune n'est inventée.
Les intitulés/dates extrêmes officiels sont à vérifier et les inventaires
complets ne sont pas encore importés. Les liens externes nécessitent Internet.

STOCKAGE
IndexedDB, local à l'origine web et au profil de navigateur. Les pièces jointes
sont gardées dans la base et incluses aux exports JSON (taille potentiellement
importante). Pas de synchronisation automatique entre Android et ordinateur.
Un effacement des données du navigateur, une navigation privée ou un changement
d'adresse du site peuvent rendre la base inaccessible. Sauvegarder régulièrement.
Ne pas ouvrir simultanément deux onglets de modification de la même base.
Le cache hors ligne ne concerne que l'application et ses ressources locales.

VALIDATION
Tests de logique : filtres, année, import CSV (guillemets, retours à la ligne),
validation JSON, échappement HTML, références BibTeX, génération des vues/formulaires.
Le scénario complet dans un vrai navigateur n'a pas pu être exécuté dans
l'environnement de création (binaire Chromium absent). Tester l'installation
et les importations sur Chrome avant d'y confier une bibliothèque importante.
