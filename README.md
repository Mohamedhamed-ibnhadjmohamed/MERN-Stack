# API Blog MERN — TP Semaine 3

Travaux pratiques du cours **MERN Stack** de l'École Polytechnique de Sousse.

Ce projet est la continuité des Semaines 1 et 2. La Semaine 3 refactorise l'API selon l'architecture **SoC (Separation of Concerns)** :

- `server.js` : configuration Express, middlewares globaux et montage des routeurs ;
- `routes/` : aiguillage des URL vers les contrôleurs ;
- `controllers/` : logique métier et réponses JSON ;
- `utils/` : fonctions réutilisables, notamment la validation.

Le CRUD des articles est complété avec **PUT** et **DELETE**, et le domaine **Users** est ajouté avec deux utilisateurs, un filtre par rôle et une validation réutilisable.

## Objectifs

- Comprendre les limites d'un serveur monolithique.
- Découper une application Express en routes, contrôleurs et utilitaires.
- Utiliser `express.Router()` et `module.exports`.
- Implémenter les opérations CRUD : `GET`, `POST`, `PUT`, `DELETE`.
- Utiliser `find`, `findIndex`, `filter` et `some`.
- Créer un module de validation réutilisable.
- Tester les routes avec Postman et avec `node:test`.

## Technologies utilisées

| Technologie | Rôle |
| ----------- | ---- |
| Node.js | Exécution du JavaScript côté serveur |
| Express.js | Création de l'API REST et des routeurs |
| JavaScript ES6+ | Fonctions fléchées, déstructuration, méthodes de tableaux |
| `node:test` + `fetch` | Tests automatisés |
| Postman | Tests manuels et captures d'écran |
| nodemon | Rechargement automatique en développement |
| Git / GitHub | Versionnement et publication |

## Prérequis

- Node.js LTS (testé avec Node.js **26.10.0**)
- npm (testé avec npm **11.15.0**)
- Postman, Thunder Client ou `curl`
- Git

## Installation

```bash
npm install
```

## Démarrage

```bash
npm start          # démarrage simple
npm run dev        # démarrage avec nodemon
npm run exercices  # exercices JavaScript des semaines précédentes
npm test           # tests automatisés
```

Le serveur écoute par défaut sur `http://localhost:3000`. Le port peut être changé avec `PORT` :

```bash
# PowerShell
$env:PORT=4000; npm run dev
```

## Architecture du projet

```text
.
├── server.js                       # Configuration Express et montage des routeurs
├── controllers/
│   ├── articleController.js        # Logique métier des articles
│   ├── userController.js           # Logique métier des utilisateurs
│   └── mainController.js           # Accueil, /about et /contact conservés
├── routes/
│   ├── articleRoutes.js            # Routes /api/articles
│   ├── userRoutes.js               # Routes /api/users
│   └── mainRoutes.js               # Routes générales
├── utils/
│   └── validators.js               # estNonVide et estEmailValide
├── tests/
│   └── api.test.js                 # 30 tests automatisés
├── postman/
│   └── api-blog-mern-semaine-3.postman_collection.json
├── docs/
│   ├── compte-rendu.md             # Compte-rendu de la Semaine 3
│   ├── compte-rendu-semaine-1.md   # Archive Semaine 1
│   ├── compte-rendu-semaine-2.md   # Archive Semaine 2
│   └── captures/
│       ├── README.md
│       ├── semaine-2/
│       └── semaine-3/
├── exercices_js.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Routes de l'API

### Routes générales

| Méthode | Route | Description | Statut |
| ------- | ----- | ----------- | ------ |
| GET | `/` | Confirmation du serveur modulaire | 200 |
| GET | `/about` | Métadonnées de l'application | 200 |
| POST | `/contact` | Validation d'un message de contact | 200 / 400 |

### Articles

| Méthode | Route | Description | Statut |
| ------- | ----- | ----------- | ------ |
| GET | `/api/articles` | Liste des articles, filtre `?author=` | 200 |
| GET | `/api/articles/:id` | Article par identifiant | 200 / 404 |
| POST | `/api/articles` | Création (`title`, `author`) | 201 / 400 |
| PUT | `/api/articles/:id` | Mise à jour partielle ou totale | 200 / 404 |
| DELETE | `/api/articles/:id` | Suppression | 200 / 404 |

### Utilisateurs

| Méthode | Route | Description | Statut |
| ------- | ----- | ----------- | ------ |
| GET | `/api/users` | Liste des utilisateurs, filtres `?role=` et `?name=` | 200 |
| GET | `/api/users/:id` | Utilisateur par identifiant | 200 / 404 |
| POST | `/api/users` | Création (`name`, `email`, `role` optionnel) | 201 / 400 |
| DELETE | `/api/users/:id` | Suppression | 200 / 404 |

## Exemples de requêtes

### Articles

```bash
curl.exe http://localhost:3000/api/articles
curl.exe "http://localhost:3000/api/articles?author=Aya"
curl.exe http://localhost:3000/api/articles/2
```

Création :

```bash
curl.exe -X POST http://localhost:3000/api/articles ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Article créé avec Postman\",\"author\":\"Youssef\"}"
```

Mise à jour :

```bash
curl.exe -X PUT http://localhost:3000/api/articles/2 ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Express et Architecture SoC Maîtrisés\"}"
```

Suppression :

```bash
curl.exe -X DELETE http://localhost:3000/api/articles/1
```

### Utilisateurs

```bash
curl.exe http://localhost:3000/api/users
curl.exe "http://localhost:3000/api/users?role=admin"
curl.exe http://localhost:3000/api/users/1
```

Création valide :

```bash
curl.exe -X POST http://localhost:3000/api/users ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Sami Ben Ahmed\",\"email\":\"sami.benahmed@example.com\",\"role\":\"user\"}"
```

Réponse :

```json
{
  "message": "Utilisateur créé",
  "user": {
    "id": 3,
    "name": "Sami Ben Ahmed",
    "email": "sami.benahmed@example.com",
    "role": "user"
  }
}
```

Erreur de validation :

```bash
curl.exe -X POST http://localhost:3000/api/users ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Test\",\"email\":\"email-invalide\"}"
```

```json
{
  "error": "L'email est invalide : il doit contenir '@' et '.'."
}
```

Suppression :

```bash
curl.exe -X DELETE http://localhost:3000/api/users/1
```

## Module de validation

`utils/validators.js` expose deux fonctions :

```js
const estNonVide = (chaine) => typeof chaine === 'string' && chaine.trim().length > 0;

const estEmailValide = (email) =>
  typeof email === 'string' && email.includes('@') && email.includes('.');
```

Elles sont utilisées dans `userController.js` pour renvoyer une erreur `400` explicite si le nom est vide ou si l'email est invalide.

## Tests automatisés

```bash
npm test
```

Résultat de la dernière exécution : **30 tests réussis, 0 échec**.

Les tests couvrent :

- le serveur modulaire et la route d'accueil ;
- les articles : liste, filtre, lecture par id, création, mise à jour, suppression et erreurs 404 ;
- les utilisateurs : liste, filtre par rôle, lecture, création valide, nom vide, email invalide, suppression et erreurs 404 ;
- les routes générales `/about` et `/contact` ;
- le JSON mal formé et les routes inconnues.

## Tester avec Postman

1. Lancer le serveur : `npm run dev`.
2. Importer `postman/api-blog-mern-semaine-3.postman_collection.json`.
3. Vérifier la variable `baseUrl` (`http://localhost:3000`).
4. Exécuter les dossiers **Articles** puis **Users**.

La collection contient des assertions sur les statuts et les champs importants. Les données étant en mémoire, il est conseillé de redémarrer le serveur avant une nouvelle exécution complète de la collection.

Les captures d'écran à réaliser sont listées dans `docs/captures/semaine-3/README.md`.

## Données en mémoire

Les articles et les utilisateurs sont stockés dans des tableaux JavaScript. Ils sont réinitialisés à chaque redémarrage du serveur. La persistance MongoDB sera ajoutée dans une séance ultérieure.

## Branches Git

- `Semaine-1` : travail de la Semaine 1, conservé.
- `Semaine-2` : travail de la Semaine 2, conservé.
- `Semaine-3` : architecture SoC, CRUD PUT/DELETE, utilisateurs et validators.

> Git interdit les espaces dans les noms de branches. La branche demandée « Semaine 3 » est donc nommée **`Semaine-3`**.

## Comptes-rendus

- `docs/compte-rendu.md` : compte-rendu de la Semaine 3.
- `docs/compte-rendu-semaine-1.md` : archive de la Semaine 1.
- `docs/compte-rendu-semaine-2.md` : archive de la Semaine 2.
