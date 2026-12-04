# Captures Postman — Semaine 2

Ce dossier est prévu pour les captures d'écran réelles des tests Postman de la Semaine 2.

## Procédure

1. Lancer le serveur : `npm run dev`.
2. Importer `docs/postman/api-blog-mern.postman_collection.json`.
3. Vérifier que la variable `baseUrl` vaut `http://localhost:3000`.
4. Exécuter les requêtes du dossier **« Exercice 1 - Nouvelles routes (Semaine 2) »**.
5. Faire une capture montrant la méthode, l'URL, le corps éventuel, le statut et la réponse JSON.
6. Enregistrer les images dans ce dossier avec les noms ci-dessous.

## Fichiers attendus

| Fichier | Requête | Cas |
| ------- | ------- | --- |
| `01-get-about.png` | `GET /about` | succès |
| `02-get-users.png` | `GET /api/users` | succès |
| `03-get-user-1.png` | `GET /api/users/1` | succès |
| `04-get-user-999.png` | `GET /api/users/999` | erreur 404 |
| `05-get-users-filter-name.png` | `GET /api/users?name=Aya` | filtre |
| `06-get-article-2.png` | `GET /api/articles/2` | succès |
| `07-get-article-99.png` | `GET /api/articles/99` | erreur 404 |
| `08-get-articles-filter-author.png` | `GET /api/articles?author=Aya` | filtre |
| `09-post-article-success.png` | `POST /api/articles` | succès 201 |
| `10-post-article-error.png` | `POST /api/articles` | auteur manquant, 400 |
| `11-post-contact-success.png` | `POST /contact` | succès 200 |
| `12-post-contact-error.png` | `POST /contact` | email manquant, 400 |

> Les réponses HTTP réelles sont également reproduites sous forme de texte dans `docs/compte-rendu.md`. Aucune capture n'est fournie artificiellement.
