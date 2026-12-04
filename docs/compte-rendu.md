# Compte-rendu — TP MERN Semaine 3

**Formation :** MERN Stack
**Établissement :** École Polytechnique de Sousse
**Étudiant :** Mohamedhamed Ibnhadjmohamed
**Support :** `S2_Seance_Interactive.pdf` — « Structuration Professionnelle de l'API : Architecture Modulaire SoC »
**Projet :** API Blog MERN
**Branche Git :** `Semaine-3`

---

## 1. Introduction

La Semaine 3 marque le passage d'un serveur monolithique à une architecture professionnelle **SoC (Separation of Concerns)**. Le fichier `server.js` ne contient plus la logique métier : il configure Express, active les middlewares et monte des routeurs spécialisés.

Le TP complète également le CRUD des articles avec `PUT` et `DELETE`, ajoute le domaine **Users** et introduit un module de validation réutilisable dans `utils/validators.js`.

Les fonctionnalités des semaines précédentes sont conservées : routes `/about` et `/contact`, filtre `?author=`, filtre `?name=` des utilisateurs et exercices JavaScript.

---

## 2. Objectifs du TP

1. Comprendre les limites d'un serveur monolithique.
2. Séparer la configuration, le routage et la logique métier.
3. Utiliser `express.Router()` et `module.exports`.
4. Implémenter les opérations CRUD complètes : `GET`, `POST`, `PUT`, `DELETE`.
5. Utiliser `find`, `findIndex`, `filter` et `some`.
6. Modulariser une nouvelle ressource `users`.
7. Créer et consommer un module de validation réutilisable.
8. Vérifier les routes avec Postman et des tests automatisés.

---

## 3. Architecture SoC

### 3.1 Principe

L'architecture SoC divise le code selon les responsabilités :

| Couche | Fichier(s) | Responsabilité |
| ------ | ---------- | -------------- |
| Configuration | `server.js` | Express, middlewares, port, montage des routeurs |
| Routage | `routes/*.js` | Association verbe HTTP + URL → fonction du contrôleur |
| Logique métier | `controllers/*.js` | Validation, recherche, calcul, réponse JSON |
| Utilitaires | `utils/validators.js` | Fonctions de validation réutilisables |

Analogie du restaurant :

- `server.js` est le gérant qui prépare la salle et transmet les commandes ;
- `routes/` est le serveur en salle qui dirige chaque commande vers le bon cuisinier ;
- `controllers/` est le chef qui prépare la réponse ;
- les données en mémoire sont le garde-manger.

### 3.2 Pipeline d'une requête

```text
Client (Postman / navigateur)
        |
        v
server.js  →  routes/articleRoutes.js  →  controllers/articleController.js
        |                                           |
        |                                           v
        |                                  Données en mémoire
        |
        v
Réponse JSON (200, 201, 400 ou 404)
```

### 3.3 Arborescence créée

```text
.
├── server.js
├── controllers/
│   ├── articleController.js
│   ├── userController.js
│   └── mainController.js
├── routes/
│   ├── articleRoutes.js
│   ├── userRoutes.js
│   └── mainRoutes.js
├── utils/
│   └── validators.js
├── tests/
│   └── api.test.js
├── postman/
│   └── api-blog-mern-semaine-3.postman_collection.json
└── docs/
    └── captures/semaine-3/
```

`mainController.js` et `mainRoutes.js` ont été ajoutés pour déplacer les routes générales `/`, `/about` et `/contact` dans l'architecture SoC, sans supprimer ces fonctionnalités.

---

## 4. Réponses aux deux encadrés « Prédisez »

### 4.1 Première prédiction : taille et collaboration sur un serveur monolithique

**Question :** avec 10 ressources et 5 opérations par ressource, combien de lignes contiendrait `server.js` ? Que se passe-t-il si deux développeurs travaillent en même temps sur Git sur ce même fichier ?

**Réponse justifiée :**

- 10 ressources × 5 opérations = **50 routes**.
- Si chaque route, sa validation et sa réponse occupent environ 10 à 20 lignes, le fichier atteindrait facilement **500 à 1 000 lignes**, sans compter les données, les middlewares et les fonctions utilitaires.
- Un tel fichier devient difficile à lire, à tester et à maintenir.
- Deux développeurs modifiant le même `server.js` provoquent des **conflits Git** fréquents, car ils touchent le même fichier et parfois les mêmes zones.
- Une erreur dans une route peut casser d'autres routes, car tout est couplé dans un seul fichier.

L'architecture SoC répond à ce problème en séparant les responsabilités et en réduisant les zones de conflit.

### 4.2 Deuxième prédiction : la réponse de `GET /api/articles` change-t-elle ?

**Question :** après la refactorisation, la réponse JSON de `GET http://localhost:3000/api/articles` va-t-elle changer ?

**Réponse justifiée :**

Non. La refactorisation modifie l'organisation interne du code, mais pas le contrat externe de l'API :

- l'URL reste `/api/articles` ;
- la méthode reste `GET` ;
- les données et leur structure restent identiques ;
- le contrôleur renvoie toujours `{ total, articles }` avec le statut `200`.

**Vérification réelle :** après la refactorisation, la réponse observée est exactement :

```json
{
  "total": 3,
  "articles": [
    { "id": 1, "title": "Bienvenue sur le blog", "author": "Admin" },
    { "id": 2, "title": "Mon premier serveur Express", "author": "Aya" },
    { "id": 3, "title": "Tester une API avec Postman", "author": "Aya" }
  ]
}
```

Le client extérieur ne voit aucune différence ; seule l'architecture interne est plus propre.

---

## 5. Explication du code

### 5.1 `server.js`

`server.js` est réduit à la configuration :

- importation d'Express et des routeurs ;
- activation de `express.json()` ;
- middleware de journalisation ;
- montage de `/api/articles`, `/api/users` et des routes générales ;
- gestion des 404 et des erreurs ;
- démarrage du serveur et export pour les tests.

```js
const express = require('express');
const mainRoutes = require('./routes/mainRoutes');
const articleRoutes = require('./routes/articleRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`);
  next();
});

app.use('/api/articles', articleRoutes);
app.use('/api/users', userRoutes);
app.use('/', mainRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route introuvable.' });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'Le corps de la requête doit être un JSON valide.',
    });
  }

  console.error(err);
  return res.status(500).json({ error: 'Erreur interne du serveur.' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Serveur modulaire en écoute sur http://localhost:${PORT}`);
  });
}

module.exports = app;
```

### 5.2 `controllers/articleController.js`

Le contrôleur contient les données et les cinq opérations du CRUD :

- `getAllArticles` : liste avec filtre optionnel `?author=` ;
- `getArticleById` : recherche avec `find()` et 404 si absent ;
- `createArticle` : validation de `title` et `author`, statut 201 ;
- `updateArticle` : `findIndex()` puis mise à jour, statut 200 ou 404 ;
- `deleteArticle` : `some()` puis `filter()`, statut 200 ou 404.

Extrait de la mise à jour :

```js
const updateArticle = (req, res) => {
  const id = Number(req.params.id);
  const { title, author } = req.body ?? {};
  const index = articles.findIndex((article) => article.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Article ${id} introuvable` });
  }

  if (title) articles[index].title = title;
  if (author) articles[index].author = author;

  return res.status(200).json({ message: 'Article mis à jour', article: articles[index] });
};
```

Extrait de la suppression :

```js
const deleteArticle = (req, res) => {
  const id = Number(req.params.id);
  const articleExiste = articles.some((article) => article.id === id);

  if (!articleExiste) {
    return res
      .status(404)
      .json({ error: `Impossible de supprimer : article ${id} introuvable` });
  }

  articles = articles.filter((article) => article.id !== id);

  return res.status(200).json({ message: `Article ${id} supprimé avec succès` });
};
```

### 5.3 `routes/articleRoutes.js`

Le routeur est monté sur `/api/articles` dans `server.js`. Les chemins sont donc relatifs :

```js
const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');

router.get('/', articleController.getAllArticles);
router.get('/:id', articleController.getArticleById);
router.post('/', articleController.createArticle);
router.put('/:id', articleController.updateArticle);
router.delete('/:id', articleController.deleteArticle);

module.exports = router;
```

---

## 6. Gestion des utilisateurs

### 6.1 Données

Le contrôleur contient deux utilisateurs fictifs avec `id`, `name`, `email` et `role` :

```js
let users = [
  {
    id: 1,
    name: 'Youssef Ben Ali',
    email: 'youssef.benali@polytechnique.tn',
    role: 'admin',
  },
  {
    id: 2,
    name: 'Aya Trabelsi',
    email: 'aya.trabelsi@polytechnique.tn',
    role: 'user',
  },
];
```

### 6.2 Fonctions

- `getAllUsers` : renvoie tous les utilisateurs et accepte `?role=admin`. Le filtre `?name=` de la Semaine 2 est conservé.
- `getUserById` : utilise `find()` et renvoie 404 si l'utilisateur n'existe pas.
- `createUser` : valide `name` et `email`, attribue un identifiant et renvoie 201.
- `deleteUser` : vérifie l'existence avec `some()`, supprime avec `filter()` et renvoie 200 ou 404.

### 6.3 Code complet de `controllers/userController.js`

```js
const { estNonVide, estEmailValide } = require('../utils/validators');

let users = [
  {
    id: 1,
    name: 'Youssef Ben Ali',
    email: 'youssef.benali@polytechnique.tn',
    role: 'admin',
  },
  {
    id: 2,
    name: 'Aya Trabelsi',
    email: 'aya.trabelsi@polytechnique.tn',
    role: 'user',
  },
];

let prochainUserId = 3;

const getAllUsers = (req, res) => {
  const { role, name } = req.query;
  let resultat = users;

  if (role && typeof role === 'string') {
    resultat = resultat.filter(
      (utilisateur) => utilisateur.role.toLowerCase() === role.trim().toLowerCase(),
    );
  }

  if (name && typeof name === 'string') {
    resultat = resultat.filter((utilisateur) =>
      utilisateur.name.toLowerCase().includes(name.trim().toLowerCase()),
    );
  }

  res.status(200).json(resultat);
};

const getUserById = (req, res) => {
  const id = Number(req.params.id);
  const utilisateur = users.find((user) => user.id === id);

  if (!utilisateur) {
    return res.status(404).json({ error: `Utilisateur ${id} introuvable` });
  }

  return res.status(200).json(utilisateur);
};

const createUser = (req, res) => {
  const { name, email, role } = req.body ?? {};

  if (!estNonVide(name)) {
    return res.status(400).json({ error: 'Le nom est obligatoire et ne peut pas être vide.' });
  }

  if (!estEmailValide(email)) {
    return res
      .status(400)
      .json({ error: "L'email est invalide : il doit contenir '@' et '.'." });
  }

  const roleFinal = estNonVide(role) ? role.trim() : 'user';
  const nouvelUtilisateur = {
    id: prochainUserId,
    name: name.trim(),
    email: email.trim(),
    role: roleFinal,
  };

  prochainUserId += 1;
  users.push(nouvelUtilisateur);

  return res.status(201).json({ message: 'Utilisateur créé', user: nouvelUtilisateur });
};

const deleteUser = (req, res) => {
  const id = Number(req.params.id);
  const utilisateurExiste = users.some((user) => user.id === id);

  if (!utilisateurExiste) {
    return res.status(404).json({ error: `Utilisateur ${id} introuvable` });
  }

  users = users.filter((user) => user.id !== id);

  return res.status(200).json({ message: `Utilisateur ${id} supprimé avec succès` });
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  deleteUser,
};
```

### 6.4 Code complet de `routes/userRoutes.js`

```js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.post('/', userController.createUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
```

---

## 7. Module de validation réutilisable

`utils/validators.js` centralise les contrôles pour éviter de répéter la validation dans chaque contrôleur.

```js
const estNonVide = (chaine) => typeof chaine === 'string' && chaine.trim().length > 0;

const estEmailValide = (email) =>
  typeof email === 'string' && email.includes('@') && email.includes('.');

module.exports = { estNonVide, estEmailValide };
```

Utilisation dans `createUser` :

```js
const { estNonVide, estEmailValide } = require('../utils/validators');

if (!estNonVide(name)) {
  return res.status(400).json({ error: 'Le nom est obligatoire et ne peut pas être vide.' });
}

if (!estEmailValide(email)) {
  return res.status(400).json({
    error: "L'email est invalide : il doit contenir '@' et '.'.",
  });
}
```

Avantages :

- une seule définition de la règle de validation ;
- réutilisation dans plusieurs contrôleurs ;
- tests et maintenance plus simples ;
- messages d'erreur cohérents.

---

## 8. Opérations PUT et DELETE

### 8.1 PUT

`PUT /api/articles/:id` met à jour une ressource existante.

Étapes :

1. Convertir l'identifiant avec `Number()`.
2. Chercher l'indice avec `findIndex()`.
3. Si l'indice vaut `-1`, renvoyer 404.
4. Mettre à jour les champs fournis.
5. Renvoyer l'article modifié avec le statut 200.

Exemple réellement exécuté :

```http
PUT /api/articles/2
Content-Type: application/json

{ "title": "Express et Architecture SoC Maîtrisés" }
```

```http
HTTP/1.1 200 OK
```

```json
{
  "message": "Article mis à jour",
  "article": {
    "id": 2,
    "title": "Express et Architecture SoC Maîtrisés",
    "author": "Aya"
  }
}
```

### 8.2 DELETE

`DELETE /api/articles/:id` supprime une ressource existante.

Étapes :

1. Convertir l'identifiant avec `Number()`.
2. Vérifier l'existence avec `some()`.
3. Si absent, renvoyer 404.
4. Créer un nouveau tableau sans l'élément avec `filter()`.
5. Renvoyer une confirmation 200.

Exemple réellement exécuté :

```http
DELETE /api/articles/1
```

```http
HTTP/1.1 200 OK
```

```json
{
  "message": "Article 1 supprimé avec succès"
}
```

Une seconde suppression du même identifiant renvoie bien 404.

---

## 9. Tests réellement exécutés

### 9.1 Tests automatisés

Commande :

```bash
npm test
```

Résultat réel :

```text
ℹ tests 30
ℹ suites 0
ℹ pass 30
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
```

Les 30 tests couvrent les routes générales, les articles, les utilisateurs, les validations, les erreurs 404, le JSON mal formé et les routes inconnues.

### 9.2 Vérifications HTTP avec le serveur démarré

Le serveur a été lancé avec `npm run dev` sur le port `3300` pour éviter un conflit avec le port `3000`.

| Requête | Statut observé | Résultat observé |
| ------- | -------------- | ---------------- |
| `GET /` | 200 | message du serveur modulaire |
| `GET /about` | 200 | nom, développeur, institution, version |
| `GET /api/articles` | 200 | total 3 |
| `GET /api/articles?author=Aya` | 200 | total 2 |
| `GET /api/articles/2` | 200 | article 2 |
| `POST /api/articles` | 201 | article id 4 créé |
| `PUT /api/articles/2` | 200 | titre modifié |
| `PUT /api/articles/99` | 404 | `Article 99 introuvable` |
| `DELETE /api/articles/1` | 200 | article supprimé |
| `DELETE /api/articles/99` | 404 | article introuvable |
| `GET /api/users` | 200 | 2 utilisateurs |
| `GET /api/users?role=admin` | 200 | 1 administrateur |
| `GET /api/users/1` | 200 | utilisateur 1 |
| `POST /api/users` valide | 201 | utilisateur id 3 créé |
| `POST /api/users` nom vide | 400 | message nom obligatoire |
| `POST /api/users` email invalide | 400 | message email invalide |
| `DELETE /api/users/1` | 200 | utilisateur supprimé |
| `DELETE /api/users/99` | 404 | utilisateur introuvable |
| `POST /contact` valide | 200 | message de confirmation exact |
| `POST /contact` sans email | 400 | message de validation |

Aucun écart n'a été constaté entre les résultats attendus et les résultats observés.

---

## 10. Captures d'écran Postman à réaliser

Les captures doivent être enregistrées dans `docs/captures/semaine-3/`. Elles n'ont pas été fabriquées.

### Captures demandées par le PDF

| Fichier | Requête | Cas |
| ------- | ------- | --- |
| `01-put-article-2.png` | `PUT /api/articles/2` | succès 200 |
| `02-put-article-404.png` | `PUT /api/articles/99` | erreur 404 |
| `03-delete-article-1.png` | `DELETE /api/articles/1` | succès 200 |
| `04-get-users.png` | `GET /api/users` | liste complète |
| `05-post-user-201.png` | `POST /api/users` | création valide 201 |
| `06-post-user-email-400.png` | `POST /api/users` | email invalide 400 |

### Captures complémentaires conseillées

- `GET /api/articles`
- `GET /api/articles?author=Aya`
- `GET /api/users?role=admin`
- `DELETE /api/users/1`
- `DELETE /api/users/99` (404)

---

## 11. Difficultés rencontrées et solutions

| Difficulté | Solution |
| ---------- | -------- |
| Le nom de branche demandé `Semaine 3` contient un espace | Git interdit les espaces dans les références. La branche a été nommée `Semaine-3`. |
| Le serveur monolithique contenait aussi `/about` et `/contact` | Ces routes ont été déplacées dans `mainController.js` et `mainRoutes.js` pour respecter SoC sans supprimer les fonctionnalités. |
| Le PDF demande une route d'accueil JSON | `GET /` renvoie maintenant le message JSON demandé, au lieu de l'ancienne page HTML. Les autres routes sont conservées. |
| Le PDF demande deux utilisateurs, la Semaine 2 en avait trois | Le tableau a été ramené à deux utilisateurs avec un champ `role`. Le filtre `?name=` de la Semaine 2 reste disponible. |
| Les données sont en mémoire et disparaissent au redémarrage | C'est le comportement attendu à cette séance. La persistance MongoDB sera ajoutée plus tard. |
| Les captures Postman ne peuvent pas être générées automatiquement | Les résultats réels sont documentés et les emplacements des captures sont fournis. Aucune capture n'a été inventée. |

---

## 12. Conclusion

La Semaine 3 est complète :

- l'API est refactorisée en architecture SoC ;
- les routeurs Articles et Users sont montés dans `server.js` ;
- le CRUD des articles inclut désormais `PUT` et `DELETE` ;
- le domaine Users dispose de la liste, du filtre par rôle, de la lecture, de la création et de la suppression ;
- `utils/validators.js` centralise la validation ;
- les 30 tests automatisés passent ;
- les tests HTTP réels ont confirmé les statuts et les réponses ;
- la collection Postman est fournie dans `postman/` ;
- le travail est isolé sur la branche `Semaine-3` sans écraser les semaines précédentes.

Les prochaines étapes consisteront à remplacer les tableaux en mémoire par MongoDB et Mongoose, sans modifier l'architecture des routes.
