# Captures Postman — Semaine 3

Ce dossier est prévu pour les captures d'écran réelles du TP Semaine 3. Aucune capture n'est fournie artificiellement.

## Procédure

1. Lancer le serveur : `npm run dev`.
2. Importer `postman/api-blog-mern-semaine-3.postman_collection.json`.
3. Vérifier que `baseUrl` vaut `http://localhost:3000`.
4. Exécuter les requêtes dans l'ordre des dossiers **Articles** puis **Users**.
5. Faire une capture montrant la méthode, l'URL, le corps éventuel, le statut et la réponse JSON.
6. Enregistrer les images dans ce dossier avec les noms ci-dessous.

## Captures demandées par le PDF

| Fichier | Requête | Cas |
| ------- | ------- | --- |
| `01-put-article-2.png` | `PUT /api/articles/2` | succès 200 |
| `02-put-article-404.png` | `PUT /api/articles/99` | erreur 404 |
| `03-delete-article-1.png` | `DELETE /api/articles/1` | succès 200 |
| `04-get-users.png` | `GET /api/users` | liste complète |
| `05-post-user-201.png` | `POST /api/users` | création valide 201 |
| `06-post-user-email-400.png` | `POST /api/users` | email invalide 400 |

## Captures complémentaires conseillées

| Fichier | Requête |
| ------- | ------- |
| `07-get-articles.png` | `GET /api/articles` |
| `08-get-articles-author.png` | `GET /api/articles?author=Aya` |
| `09-get-users-role-admin.png` | `GET /api/users?role=admin` |
| `10-delete-user-1.png` | `DELETE /api/users/1` |
| `11-delete-user-404.png` | `DELETE /api/users/99` |

> Les résultats réels des tests sont reproduits sous forme de texte dans `docs/compte-rendu.md`.
