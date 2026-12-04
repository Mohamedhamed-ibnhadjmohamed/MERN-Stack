# API Blog MERN — TP Semaine 1

Travaux pratiques de la **Semaine 1 – Fondations du back-end & JavaScript avancé** (MERN Stack), École Polytechnique de Sousse.

Ce projet contient un serveur Express complet (routes de base du TP + routes de l'exercice 1) ainsi qu'un script d'exercices JavaScript modernes (exercice 2).

## Prérequis

- Node.js LTS (testé avec Node.js 26.x)
- npm
- Postman (ou Thunder Client / `curl`) pour tester les routes

## Installation

```bash
npm install
```

## Lancement

```bash
# Démarrage simple
npm start

# Démarrage avec rechargement automatique (nodemon)
npm run dev
```

Le serveur écoute par défaut sur `http://localhost:3000`. Le port peut être modifié avec la variable d'environnement `PORT` :

```bash
# PowerShell
$env:PORT=4000; npm start
```

## Routes de l'API

| Méthode | Route           | Description                                      | Statut de succès |
| ------- | --------------- | ------------------------------------------------ | ---------------- |
| GET     | `/`             | Page d'accueil HTML                              | 200              |
| GET     | `/about`        | Nom de l'application, institution et version     | 200              |
| GET     | `/api/users`    | Liste d'utilisateurs fictifs (`id`, `name`, `email`) | 200          |
| GET     | `/api/articles` | Liste des articles en mémoire                    | 200              |
| POST    | `/api/articles` | Création d'un article (`title`, `author`)        | 201              |
| POST    | `/contact`      | Réception d'un message (`email`, `message`)      | 200              |

### Exemples de requêtes

```bash
curl.exe http://localhost:3000/about
curl.exe http://localhost:3000/api/users
curl.exe http://localhost:3000/api/articles

curl.exe -X POST http://localhost:3000/api/articles -H "Content-Type: application/json" -d "{\"title\":\"Mon premier article MERN\",\"author\":\"Youssef\"}"

curl.exe -X POST http://localhost:3000/contact -H "Content-Type: application/json" -d "{\"email\":\"student@example.com\",\"message\":\"Bonjour, ceci est un test.\"}"
```

Exemple de réponse pour `GET /about` :

```json
{
  "name": "API Blog MERN",
  "institution": "École Polytechnique de Sousse",
  "version": "1.0.0"
}
```

Exemple de réponse pour `POST /contact` avec des données valides :

```json
{
  "success": true,
  "message": "Message reçu avec succès. Merci pour votre prise de contact !",
  "data": {
    "email": "student@example.com",
    "message": "Bonjour, ceci est un test."
  }
}
```

Si `email` ou `message` est absent ou vide, l'API répond **400 Bad Request** :

```json
{
  "error": "Les champs \"email\" et \"message\" sont obligatoires et ne peuvent pas être vides."
}
```

## Exercices JavaScript modernes

Le fichier `exercices_js.js` couvre les quatre parties demandées :

1. **Déstructuration** : extraction de `nom` et `role`, renommage en `statut`, valeur par défaut.
2. **Spread et immutabilité** : enrichissement d'un tableau sans modifier l'original.
3. **Méthodes de tableaux** : `filter()` pour les notes ≥ 15, puis `map()` pour les noms en majuscules.
4. **Asynchronisme** : fonction `async/await` avec attente simulée et gestion d'erreurs `try/catch`.

```bash
npm run exercices
# ou
node exercices_js.js
```

## Tests automatisés

Les routes sont vérifiées avec le lanceur de tests intégré à Node.js (`node:test`) :

```bash
npm test
```

Les tests couvrent :

- les routes `GET /`, `/about`, `/api/users`, `/api/articles` ;
- la création d'article (`POST /api/articles`, cas valide et invalide) ;
- la route `POST /contact` (cas valide, email manquant, message vide, JSON mal formé) ;
- la réponse 404 pour une route inconnue.

## Structure du projet

```text
.
├── server.js                              # Serveur Express
├── exercices_js.js                        # Exercices ES6+
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
├── docs/
│   ├── compte-rendu.md                    # Compte-rendu du TP
│   ├── captures/                          # Captures d'écran Postman
│   │   └── README.md
│   └── postman/
│       └── api-blog-mern.postman_collection.json
└── tests/
    └── api.test.js
```

## Tester avec Postman

1. Ouvrir Postman.
2. Importer `docs/postman/api-blog-mern.postman_collection.json`.
3. Vérifier la variable de collection `baseUrl` (`http://localhost:3000`).
4. Lancer le serveur avec `npm run dev`.
5. Exécuter les requêtes et enregistrer les captures d'écran dans `docs/captures/`.

## Remarques

- Les données (articles et utilisateurs) sont stockées en mémoire : elles sont réinitialisées à chaque redémarrage du serveur.
- Aucune base de données n'est utilisée à ce stade du TP (Semaine 1).
- `server.js` exporte l'application Express pour permettre les tests sans démarrer le serveur sur un port fixe.
