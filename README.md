# API Blog MERN — Séance 3

API REST du cours **MERN Stack** de l'École Polytechnique de Sousse.

La Séance 3 remplace le stockage en mémoire par **MongoDB Atlas** et **Mongoose**, avec une couche de configuration dédiée et des contrôleurs entièrement asynchrones (`async/await`).

## Technologies

| Technologie | Rôle |
| ----------- | ---- |
| Node.js | Exécution du JavaScript côté serveur |
| Express.js | API REST et routeurs modulaires |
| MongoDB Atlas | Base de données cloud persistante |
| Mongoose | ODM : schémas, modèles, validation et relations |
| `dotenv` | Chargement sécurisé des variables d'environnement |
| nodemon | Rechargement automatique en développement |

## Prérequis

- Node.js LTS
- npm
- Un cluster MongoDB Atlas et une URI de connexion

## Installation

```bash
npm install
```

## Configuration

Copier le modèle d'environnement puis renseigner les vraies valeurs localement :

```bash
cp .env.example .env
```

```dotenv
PORT=3000
MONGODB_URI=mongodb+srv://admin_mern:<password>@cluster0.xxxxx.mongodb.net/blogDB?retryWrites=true&w=majority
```

> Le fichier `.env` est ignoré par Git. Ne jamais versionner de mot de passe ni de chaîne de connexion réelle.

## Démarrage

```bash
npm start          # démarrage simple
npm run dev        # démarrage avec nodemon
npm run exercices  # exercices JavaScript des séances précédentes
```

Le serveur établit d'abord la connexion à MongoDB, puis écoute sur `http://localhost:3000` (ou sur le `PORT` défini dans `.env`).

## Architecture

```text
.
├── server.js                       # Express, dotenv, connexion MongoDB puis écoute HTTP
├── src/
│   ├── config/
│   │   └── db.js                   # connectDB(uri) : connexion Mongoose asynchrone
│   └── models/
│       ├── userModel.js            # Schéma et modèle User
│       └── articleModel.js         # Schéma et modèle Article (référence vers User)
├── controllers/
│   ├── articleController.js        # CRUD articles (async/await + populate)
│   ├── userController.js           # CRUD utilisateurs et suppression sécurisée
│   └── mainController.js           # Accueil, /about et /contact
├── routes/
│   ├── articleRoutes.js            # Routes /api/articles
│   ├── userRoutes.js               # Routes /api/users
│   └── mainRoutes.js               # Routes générales
├── utils/
│   └── validators.js               # estNonVide et estEmailValide
├── exercices_js.js
├── .env.example
├── package.json
└── package-lock.json
```

## Modèles

### User

- `name` : obligatoire, `trim`.
- `email` : obligatoire, unique, minuscules, validé par regex.
- `age` : nombre, minimum 4.
- `role` : `user` ou `admin`, par défaut `user`.
- `bio` : optionnel, maximum 200 caractères.
- `phone` : optionnel, exactement 8 chiffres.
- `createdAt` / `updatedAt` : générés par `timestamps: true`.

### Article

- `title` : obligatoire, `trim`.
- `content` : obligatoire.
- `author` : `ObjectId` obligatoire référençant `User`.
- `createdAt` / `updatedAt` : générés par `timestamps: true`.

## Routes de l'API

### Générales

| Méthode | Route | Description |
| ------- | ----- | ----------- |
| GET | `/` | Confirmation du serveur |
| GET | `/about` | Métadonnées de l'application |
| POST | `/contact` | Validation d'un message de contact |

### Articles

| Méthode | Route | Description | Statuts |
| ------- | ----- | ----------- | ------- |
| GET | `/api/articles` | Liste des articles avec auteur peuplé | 200 / 500 |
| GET | `/api/articles/:id` | Article par identifiant | 200 / 400 / 404 / 500 |
| POST | `/api/articles` | Création (`title`, `content`, `authorId`) | 201 / 400 / 404 / 500 |
| PUT | `/api/articles/:id` | Mise à jour avec validation | 200 / 400 / 404 / 500 |
| DELETE | `/api/articles/:id` | Suppression | 200 / 400 / 404 / 500 |

### Utilisateurs

| Méthode | Route | Description | Statuts |
| ------- | ----- | ----------- | ------- |
| GET | `/api/users` | Liste, filtres `?role=` et `?name=` | 200 / 500 |
| GET | `/api/users/:id` | Utilisateur par identifiant | 200 / 400 / 404 / 500 |
| POST | `/api/users` | Création (`name`, `email`, `age`, `role`, `bio`, `phone`) | 201 / 400 / 409 / 500 |
| DELETE | `/api/users/:id` | Suppression sécurisée | 200 / 400 / 404 / 500 |

## Règles métier

- Un email déjà utilisé renvoie **409 Conflict**.
- Une validation Mongoose échouée renvoie **400 Bad Request**.
- Un identifiant qui n'est pas un `ObjectId` valide renvoie **400** avec le message `Identifiant de ressource invalide (format ObjectId attendu)`.
- La suppression d'un utilisateur est refusée avec **400** s'il possède encore des articles publiés.
- Les relations article → utilisateur sont résolues avec `.populate('author', 'name email')`.

## Branches Git

- `Semaine-1` : fondations du back-end.
- `Semaine-2` : routes CRUD et exercices JavaScript.
- `Semaine-3` : architecture SoC, utilisateurs et validation.
- `Semaine-4` : MongoDB Atlas, Mongoose et asynchronisme.

> Git interdit les espaces dans les noms de branches : « Semaine 4 » est donc nommée **`Semaine-4`**.
