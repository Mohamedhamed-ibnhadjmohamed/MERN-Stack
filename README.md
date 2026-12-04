# API Blog MERN — TP Semaines 1 et 2

Travaux pratiques du cours **MERN Stack** de l'École Polytechnique de Sousse.

Ce dépôt contient une API Express pédagogique construite progressivement :

- **Semaine 1** : fondations du back-end, premier serveur Express, routes GET/POST, `express.json()`, validation et exercices JavaScript modernes.
- **Semaine 2** : extension de l'API avec les routes par identifiant, les filtres `req.query`, la validation complète des articles et les exercices JavaScript du support.

> **Remarque sur la numérotation :** le support fourni pour cette séance s'intitule `S1_Seance_Interactive.pdf` (« Séance 1 : mon premier serveur Express »). Il est utilisé comme support de la Semaine 2 conformément à la consigne de l'étudiant, en raison du décalage de numérotation des documents. Aucun PDF nommé `S2_Seance_Interactive.pdf` n'était présent dans le dossier du projet.

## Objectifs

- Consolider la création d'un serveur Express avec Node.js.
- Lire les paramètres d'URL (`req.params`), les filtres (`req.query`) et le corps JSON (`req.body`).
- Renvoyer les bons codes HTTP : `200`, `201`, `400`, `404`.
- Utiliser `find()`, `filter()`, la déstructuration et les fonctions fléchées.
- Tester les routes avec Postman et avec des tests automatisés Node.js.
- Conserver un historique Git propre par semaine.

## Technologies utilisées

| Technologie | Rôle |
| ----------- | ---- |
| Node.js | Exécution du JavaScript côté serveur |
| Express.js | Création de l'API REST |
| JavaScript ES6+ | Déstructuration, fonctions fléchées, `find`, `filter`, `map` |
| `node:test` + `fetch` | Tests automatisés des routes |
| Postman | Tests manuels et collection de requêtes |
| nodemon | Rechargement automatique en développement |
| Git / GitHub | Versionnement et publication |

## Prérequis

- Node.js LTS (testé avec Node.js **26.10.0**)
- npm (testé avec npm **11.15.0**)
- Postman, Thunder Client ou `curl` pour tester l'API
- Git pour le versionnement

## Installation

```bash
npm install
```

## Configuration

Le serveur écoute par défaut sur le port `3000`. Il est possible de le changer avec la variable d'environnement `PORT` :

```bash
# PowerShell
$env:PORT=4000; npm start
```

```bash
# Bash
PORT=4000 npm start
```

Aucune variable secrète n'est nécessaire pour cette séance. Le fichier `.gitignore` exclut `node_modules/`, les fichiers `.env`, les journaux et la couverture de tests.

## Commandes d'exécution

```bash
npm start          # démarrage simple
npm run dev        # démarrage avec nodemon
npm run exercices  # exécution des exercices JavaScript
npm test           # tests automatisés des routes
```

## Fonctionnalités réalisées

### Semaine 1 — conservée

- `GET /` : page d'accueil HTML.
- `GET /about` : informations sur l'application.
- `GET /api/users` : liste des utilisateurs fictifs.
- `GET /api/articles` : liste des articles.
- `POST /api/articles` : création d'un article.
- `POST /contact` : réception et validation d'un message.
- Middleware `express.json()` et journalisation des requêtes.
- Gestion du JSON mal formé et des routes inconnues.

### Semaine 2 — ajoutée

- `GET /api/articles/:id` : récupération d'un article par identifiant, avec `404` s'il est absent.
- `GET /api/articles?author=Aya` : filtrage des articles par auteur.
- `GET /api/users/:id` : récupération d'un utilisateur par identifiant, avec `404` s'il est absent.
- `GET /api/users?name=Aya` : filtrage des utilisateurs par nom (bonus).
- `POST /api/articles` : `title` **et** `author` obligatoires, identifiant attribué automatiquement.
- `POST /contact` : message de confirmation exact demandé par le PDF.
- Exercices JavaScript du PDF : déstructuration, `find`, `filter`, fonction fléchée de remise, bonus `map`.
- 19 tests automatisés et collection Postman mise à jour.

## Routes de l'API

| Méthode | Route | Description | Statut |
| ------- | ----- | ----------- | ------ |
| GET | `/` | Page d'accueil HTML | 200 |
| GET | `/about` | Nom de l'application, développeur, institution, version | 200 |
| GET | `/api/users` | Liste des trois utilisateurs | 200 |
| GET | `/api/users?name=Aya` | Filtre les utilisateurs par nom | 200 |
| GET | `/api/users/:id` | Un utilisateur par identifiant | 200 / 404 |
| GET | `/api/articles` | Liste des articles | 200 |
| GET | `/api/articles?author=Aya` | Filtre les articles par auteur | 200 |
| GET | `/api/articles/:id` | Un article par identifiant | 200 / 404 |
| POST | `/api/articles` | Création d'un article (`title`, `author`) | 201 / 400 |
| POST | `/contact` | Envoi d'un message (`email`, `message`) | 200 / 400 |

### Exemples de requêtes

```bash
curl.exe http://localhost:3000/about
curl.exe http://localhost:3000/api/users
curl.exe "http://localhost:3000/api/users?name=Aya"
curl.exe http://localhost:3000/api/users/1
curl.exe http://localhost:3000/api/articles
curl.exe "http://localhost:3000/api/articles?author=Aya"
curl.exe http://localhost:3000/api/articles/2

curl.exe -X POST http://localhost:3000/api/articles -H "Content-Type: application/json" -d "{\"title\":\"Mon premier article MERN\",\"author\":\"Youssef\"}"

curl.exe -X POST http://localhost:3000/contact -H "Content-Type: application/json" -d "{\"email\":\"student@example.com\",\"message\":\"Bonjour, ceci est un test.\"}"
```

Réponse de `GET /about` :

```json
{
  "name": "API Blog MERN",
  "developer": "Mohamedhamed Ibnhadjmohamed",
  "institution": "École Polytechnique de Sousse",
  "version": "1.0.0"
}
```

Réponse de `GET /api/users?name=Aya` :

```json
[
  {
    "id": 2,
    "name": "Aya Trabelsi",
    "email": "aya.trabelsi@polytechnique.tn"
  }
]
```

Réponse de `POST /contact` avec des données valides :

```json
{
  "message": "Merci, votre message a bien été reçu"
}
```

Réponse d'un article introuvable (`GET /api/articles/99`) :

```json
{
  "error": "Article 99 introuvable"
}
```

Réponse de `POST /api/articles` si `author` manque :

```json
{
  "error": "Le titre et l'auteur sont obligatoires."
}
```

## Exercices JavaScript modernes

Le fichier `exercices_js.js` conserve les exercices de la Semaine 1 et ajoute l'exercice 2 du PDF de la séance :

1. **Déstructuration** : extraction de `nom` et `role`, renommage en `statut`, valeur par défaut.
2. **Spread et immutabilité** : enrichissement d'un tableau sans modifier l'original.
3. **Méthodes de tableaux** : `filter()` pour les notes ≥ 15, puis `map()` pour les noms en majuscules.
4. **Exercice 2 du PDF** :
   - déstructuration du premier produit ;
   - `find()` pour retrouver la « Souris » ;
   - `filter()` pour les produits à moins de 100 ;
   - fonction fléchée `avecRemise()` pour appliquer 10 % de remise ;
   - bonus `map()` sur les noms de produits.
5. **Asynchronisme** : fonction `async/await` avec attente simulée et gestion d'erreurs `try/catch`.

Extrait de sortie attendue pour l'exercice 2 :

```text
Clavier 45
25
[ { nom: 'Clavier', prix: 45 }, { nom: 'Souris', prix: 25 } ]
288
```

Exécution :

```bash
npm run exercices
# ou
node exercices_js.js
```

## Tests automatisés

Les routes sont vérifiées avec le lanceur de tests intégré à Node.js (`node:test`) et `fetch` :

```bash
npm test
```

Les 19 tests couvrent :

- les routes `GET /`, `/about`, `/api/users`, `/api/articles` ;
- les filtres `?name=` et `?author=` ;
- les routes `/api/users/:id` et `/api/articles/:id`, cas valides et 404 ;
- la création d'article, cas valide et champs manquants ;
- la route `POST /contact`, cas valide, email manquant, message vide et JSON mal formé ;
- la réponse 404 pour une route inconnue.

Résultat obtenu lors de la dernière exécution : **19 tests réussis, 0 échec**.

## Structure du projet

```text
.
├── server.js                              # Serveur Express et routes de l'API
├── exercices_js.js                        # Exercices JavaScript des semaines 1 et 2
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
├── docs/
│   ├── compte-rendu.md                    # Compte-rendu de la Semaine 2
│   ├── compte-rendu-semaine-1.md          # Compte-rendu conservé de la Semaine 1
│   ├── captures/
│   │   ├── README.md                      # Captures Postman de la Semaine 1
│   │   └── semaine-2/
│   │       └── README.md                  # Captures à réaliser pour la Semaine 2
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
5. Exécuter les requêtes des dossiers « Routes de base » et « Exercice 1 - Nouvelles routes ».
6. Enregistrer les captures d'écran dans `docs/captures/semaine-2/`.

La collection contient des assertions automatiques sur les statuts et les champs importants.

## Branches Git

- `Semaine-1` : travail de la Semaine 1, conservé.
- `Semaine-2` : extension de l'API et exercices de la Semaine 2.

> Git interdit les espaces dans les noms de branches : la branche demandée `Semaine 2` est donc nommée **`Semaine-2`**.

## Remarques

- Les données (articles et utilisateurs) sont stockées en mémoire : elles sont réinitialisées à chaque redémarrage du serveur.
- Aucune base de données n'est utilisée à ce stade ; MongoDB sera introduit dans une séance ultérieure.
- `server.js` exporte l'application Express pour permettre les tests sans occuper le port `3000`.
- Le nom du développeur dans `/about` peut être modifié via la constante `DEVELOPER_NAME` dans `server.js`.
