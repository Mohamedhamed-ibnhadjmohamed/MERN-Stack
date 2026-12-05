# API Blog MERN — Séance 4

API REST du cours **MERN Stack** de l'École Polytechnique de Sousse.

La Séance 4 sécurise l'API : mots de passe hachés avec **bcryptjs**, authentification **JWT**, middlewares `protect` / `adminOnly` et contrôle de propriété sur les articles.

## Technologies

| Technologie | Rôle |
| ----------- | ---- |
| Node.js | Exécution du JavaScript côté serveur |
| Express.js | API REST et routeurs modulaires |
| MongoDB Atlas | Base de données cloud persistante |
| Mongoose | ODM : schémas, modèles, validation et relations |
| `bcryptjs` | Hachage irréversible des mots de passe avec sel |
| `jsonwebtoken` | Signature et vérification des tokens JWT |
| `dotenv` | Chargement sécurisé des variables d'environnement |
| nodemon | Rechargement automatique en développement |

## Prérequis

- Node.js LTS
- npm
- Un cluster MongoDB Atlas et une URI de connexion

## Structure du dépôt

Le projet est organisé en deux dossiers :

```text
.
├── backend/                    # API Express / MongoDB / JWT
└── frontend/                   # Application React (Vite)
```

## Installation

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

## Configuration

Copier le modèle d'environnement puis renseigner les vraies valeurs localement :

```bash
cd backend
cp .env.example .env
```

```dotenv
PORT=3000
MONGODB_URI=mongodb+srv://admin_mern:<password>@cluster0.xxxxx.mongodb.net/blogDB?retryWrites=true&w=majority
JWT_SECRET=remplacez_par_un_secret_long_et_aleatoire
```

> `.env` est ignoré par Git. Ne jamais versionner le secret JWT, un mot de passe ou une chaîne de connexion réelle.

## Démarrage

```bash
# Backend (depuis backend/)
npm start          # démarrage simple
npm run dev        # démarrage avec nodemon
npm run exercices  # exercices JavaScript des séances précédentes

# Frontend (depuis frontend/)
npm run dev        # serveur Vite
npm run build      # build de production
```

Le serveur établit d'abord la connexion à MongoDB, puis écoute sur `http://localhost:3000` (ou sur le `PORT` défini dans `.env`).

## Architecture backend

```text
backend/
├── server.js                       # Express, dotenv, connexion MongoDB puis écoute HTTP
├── src/
│   ├── config/
│   │   └── db.js                   # connectDB(uri) : connexion Mongoose asynchrone
│   ├── middlewares/
│   │   └── authMiddleware.js       # protect (JWT) et adminOnly (RBAC)
│   └── models/
│       ├── userModel.js            # Schéma et modèle User (password haché)
│       └── articleModel.js         # Schéma et modèle Article (référence vers User)
├── controllers/
│   ├── articleController.js        # CRUD articles + getMyArticles + contrôle de propriété
│   ├── userController.js           # Auth, profil, mot de passe, rôles et CRUD utilisateurs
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
- `password` : obligatoire, minimum 6 caractères, haché avec bcrypt et exclu des requêtes par défaut (`select: false`).
- `age` : nombre, minimum 4.
- `role` : `user` ou `admin`, par défaut `user`.
- `bio` : optionnel, maximum 200 caractères.
- `phone` : optionnel, exactement 8 chiffres.
- `createdAt` / `updatedAt` : générés par `timestamps: true`.

### Article

- `title` : obligatoire, `trim`.
- `content` : obligatoire.
- `author` : `ObjectId` obligatoire référençant `User`, imposé par le token JWT.
- `createdAt` / `updatedAt` : générés par `timestamps: true`.

## Routes de l'API

### Générales

| Méthode | Route | Description |
| ------- | ----- | ----------- |
| GET | `/` | Confirmation du serveur |
| GET | `/about` | Métadonnées de l'application |
| POST | `/contact` | Validation d'un message de contact |

### Authentification et utilisateurs

| Méthode | Route | Accès | Description | Statuts |
| ------- | ----- | ----- | ----------- | ------- |
| POST | `/api/users/register` | Public | Inscription, rôle `user` forcé, retourne un JWT | 201 / 400 / 409 / 500 |
| POST | `/api/users/login` | Public | Connexion, retourne un JWT | 200 / 400 / 401 / 500 |
| GET | `/api/users/profile` | `protect` | Profil de l'utilisateur connecté | 200 / 401 / 500 |
| PUT | `/api/users/update-password` | `protect` | Changement de mot de passe | 200 / 400 / 401 / 500 |
| PUT | `/api/users/:id/role` | `protect` + `adminOnly` | Modification du rôle | 200 / 400 / 403 / 404 / 500 |
| GET | `/api/users` | `protect` + `adminOnly` | Liste, filtres `?role=` et `?name=` | 200 / 401 / 403 / 500 |
| GET | `/api/users/:id` | Public | Utilisateur par identifiant (sans mot de passe) | 200 / 400 / 404 / 500 |
| POST | `/api/users` | Public | Alias d'inscription conservé | 201 / 400 / 409 / 500 |
| DELETE | `/api/users/:id` | `protect` + `adminOnly` | Suppression sécurisée | 200 / 400 / 401 / 403 / 404 / 500 |

### Articles

| Méthode | Route | Accès | Description | Statuts |
| ------- | ----- | ----- | ----------- | ------- |
| GET | `/api/articles` | Public | Liste des articles avec auteur peuplé | 200 / 500 |
| GET | `/api/articles/my-articles` | `protect` | Articles de l'utilisateur connecté | 200 / 401 / 500 |
| GET | `/api/articles/:id` | Public | Article par identifiant | 200 / 400 / 404 / 500 |
| POST | `/api/articles` | `protect` | Création (`title`, `content`) | 201 / 401 / 400 / 500 |
| PUT | `/api/articles/:id` | `protect` | Mise à jour par l'auteur ou un admin | 200 / 400 / 401 / 403 / 404 / 500 |
| DELETE | `/api/articles/:id` | `protect` | Suppression par l'auteur ou un admin | 200 / 400 / 401 / 403 / 404 / 500 |

## Règles de sécurité

- Le mot de passe est haché avec `bcrypt.genSalt(10)` + `bcrypt.hash()` avant stockage.
- Aucun mot de passe ni hash n'est renvoyé dans les réponses JSON.
- Le JWT contient uniquement `id` et `role`, avec une expiration de `1d`.
- Le secret JWT est lu exclusivement depuis `process.env.JWT_SECRET`.
- Les routes d'écriture des articles utilisent `author: req.user._id`, jamais `authorId` du body.
- L'inscription publique force toujours `role = 'user'`.
- Un token expiré renvoie **401** avec `Votre session a expire, veuillez vous reconnecter`.
- Un utilisateur authentifié sans droits admin reçoit **403**.
- Un email déjà utilisé renvoie **409 Conflict**.
- Un identifiant `ObjectId` invalide renvoie **400**.
- La suppression d'un utilisateur est refusée avec **400** s'il possède encore des articles publiés.
- Les relations article → utilisateur sont résolues avec `.populate('author', 'name email')`.

## Branches Git

- `Semaine-1` : fondations du back-end.
- `Semaine-2` : routes CRUD et exercices JavaScript.
- `Semaine-3` : architecture SoC, utilisateurs et validation.
- `Semaine-4` : MongoDB Atlas, Mongoose et asynchronisme.
- `Semaine-5` : authentification JWT, bcrypt et sécurité des routes.

> Git interdit les espaces dans les noms de branches : « Semaine 5 » est donc nommée **`Semaine-5`**.
