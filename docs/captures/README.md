# Captures d'écran Postman

Ce dossier est prévu pour les captures d'écran demandées dans le compte-rendu.

## Marche à suivre

1. Lancer le serveur : `npm run dev`.
2. Importer la collection `docs/postman/api-blog-mern.postman_collection.json` dans Postman.
3. Exécuter chaque requête, puis faire une capture d'écran montrant l'URL, la méthode, le corps envoyé et la réponse (statut + JSON).
4. Enregistrer les images dans ce dossier avec les noms suivants :

| Fichier                          | Requête                          |
| -------------------------------- | -------------------------------- |
| `01-get-about.png`               | `GET /about`                     |
| `02-get-users.png`               | `GET /api/users`                 |
| `03-get-articles.png`            | `GET /api/articles`              |
| `04-post-article.png`            | `POST /api/articles`             |
| `05-post-contact-valide.png`     | `POST /contact` (données valides) |
| `06-post-contact-invalide.png`   | `POST /contact` (champ manquant) |

Les réponses HTTP réelles sont également reproduites sous forme de texte dans `docs/compte-rendu.md`.
