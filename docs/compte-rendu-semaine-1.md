# Compte-rendu — TP Semaine 1 : Fondations MERN

**Formation :** MERN Stack — Semaine 1  
**Établissement :** École Polytechnique de Sousse  
**Sujet :** Préparation de l'environnement, architecture MERN, asynchronisme, Express.js et JavaScript moderne (ES6+)  
**Projet :** API Blog MERN

---

## 1. Objectifs du TP

Ce TP poursuit les objectifs suivants :

1. Mettre en place un environnement de développement Node.js fonctionnel.
2. Comprendre l'architecture découplée MERN et l'approche « API-First ».
3. Comprendre l'asynchronisme et l'ordre de priorité d'exécution dans Node.js.
4. Organiser un projet Express de manière claire et maintenable.
5. Étendre un serveur Express avec de nouvelles routes `GET` et `POST`.
6. Utiliser le middleware `express.json()` pour traiter les corps de requête JSON.
7. Mettre en pratique les syntaxes JavaScript modernes : déstructuration, spread, `filter`, `map`, `async/await` et `try/catch`.

---

## 2. Environnement de travail

| Outil    | Version utilisée |
| -------- | ---------------- |
| Node.js  | 26.10.0          |
| npm      | 11.15.0          |
| Express  | 5.3.0            |
| nodemon  | 3.1.14           |
| Éditeur  | Visual Studio Code |
| Test API | Postman / tests automatisés Node.js |

Installation du projet :

```bash
npm install
```

Démarrage du serveur :

```bash
npm start       # démarrage simple
npm run dev     # démarrage avec nodemon
```

Le serveur écoute par défaut sur `http://localhost:3000`. Le port est configurable avec la variable d'environnement `PORT`.

---

## 3. Organisation du projet

```text
.
├── server.js
├── exercices_js.js
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
├── docs/
│   ├── compte-rendu.md
│   ├── captures/
│   │   └── README.md
│   └── postman/
│       └── api-blog-mern.postman_collection.json
└── tests/
    └── api.test.js
```

Le fichier `.gitignore` exclut notamment `node_modules/` et `.env`, conformément à la règle d'or du support de cours. Les dépendances peuvent être réinstallées avec `npm install` sans versionner le dossier `node_modules`.

Le serveur reste volontairement contenu dans un seul fichier `server.js` pour cette première séance. La séparation en dossiers `controllers/`, `models/`, `routes/` et `middlewares/` sera introduite lorsque l'application gagnera en complexité (MongoDB, authentification, etc.).

---

## 4. Exercice 1 — Extension du serveur Express

### 4.1 Routes du TP conservées

Les routes fournies dans le support sont conservées :

- `GET /` : page d'accueil HTML ;
- `GET /api/articles` : liste des articles ;
- `POST /api/articles` : création d'un article avec validation du titre.

Le middleware `express.json()` et le middleware de journalisation des requêtes sont également toujours actifs.

### 4.2 Route `GET /about`

Cette route renvoie les informations générales de l'application.

```js
app.get('/about', (req, res) => {
  res.status(200).json({
    name: APP_NAME,
    institution: INSTITUTION,
    version: APP_VERSION,
  });
});
```

Avec :

```js
const APP_NAME = 'API Blog MERN';
const APP_VERSION = '1.0.0';
const INSTITUTION = 'École Polytechnique de Sousse';
```

**Test — `GET http://localhost:3000/about`**

```http
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
```

```json
{
  "name": "API Blog MERN",
  "institution": "École Polytechnique de Sousse",
  "version": "1.0.0"
}
```

La route respecte les trois informations demandées : nom de l'application, institution et version.

### 4.3 Route `GET /api/users`

La liste des utilisateurs est stockée en mémoire, comme la liste des articles.

```js
const users = [
  { id: 1, name: 'Youssef Ben Ali', email: 'youssef.benali@polytechnique.tn' },
  { id: 2, name: 'Aya Trabelsi', email: 'aya.trabelsi@polytechnique.tn' },
  { id: 3, name: 'Karim Mansour', email: 'karim.mansour@polytechnique.tn' },
];

app.get('/api/users', (req, res) => {
  res.status(200).json(users);
});
```

**Test — `GET http://localhost:3000/api/users`**

```http
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
```

```json
[
  {
    "id": 1,
    "name": "Youssef Ben Ali",
    "email": "youssef.benali@polytechnique.tn"
  },
  {
    "id": 2,
    "name": "Aya Trabelsi",
    "email": "aya.trabelsi@polytechnique.tn"
  },
  {
    "id": 3,
    "name": "Karim Mansour",
    "email": "karim.mansour@polytechnique.tn"
  }
]
```

Chaque utilisateur contient bien les champs demandés : `id`, `name` et `email`.

### 4.4 Route `POST /contact`

Cette route reçoit un email et un message, puis vérifie que les deux champs sont présents et non vides.

```js
app.post('/contact', (req, res) => {
  const { email, message } = req.body ?? {};

  const emailValide = typeof email === 'string' && email.trim() !== '';
  const messageValide = typeof message === 'string' && message.trim() !== '';

  if (!emailValide || !messageValide) {
    return res.status(400).json({
      error: 'Les champs "email" et "message" sont obligatoires et ne peuvent pas être vides.',
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Message reçu avec succès. Merci pour votre prise de contact !',
    data: {
      email: email.trim(),
      message: message.trim(),
    },
  });
});
```

Points importants :

- `req.body ?? {}` évite une erreur si aucun corps JSON n'est fourni.
- `typeof ... === 'string'` vérifie le type des données.
- `.trim()` considère une chaîne composée uniquement d'espaces comme vide.
- Le statut **400 Bad Request** est renvoyé si un champ manque ou est vide.
- Le statut **200 OK** est renvoyé si les données sont valides.

**Test valide — `POST http://localhost:3000/contact`**

Corps envoyé :

```json
{
  "email": "student@example.com",
  "message": "Bonjour, ceci est un test."
}
```

Réponse :

```http
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
```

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

**Test invalide — email manquant**

Corps envoyé :

```json
{
  "message": "Bonjour"
}
```

Réponse :

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json; charset=utf-8
```

```json
{
  "error": "Les champs \"email\" et \"message\" sont obligatoires et ne peuvent pas être vides."
}
```

**Test invalide — message vide**

Corps envoyé :

```json
{
  "email": "student@example.com",
  "message": "   "
}
```

La réponse est également **400 Bad Request**, car le message ne contient que des espaces.

### 4.5 Rôle du middleware `express.json()`

Lorsqu'un client envoie une requête `POST`, le corps de la requête arrive sous forme de flux de texte brut. Sans traitement, Express ne sait pas interpréter ce contenu et `req.body` reste `undefined`.

La ligne suivante :

```js
app.use(express.json());
```

demande à Express de :

1. lire le corps de la requête ;
2. vérifier que le contenu est du JSON ;
3. convertir ce JSON en objet JavaScript ;
4. placer le résultat dans `req.body`.

Elle doit être déclarée **avant** les routes qui utilisent `req.body`. C'est ce qui permet à `POST /api/articles` et `POST /contact` de récupérer directement `title`, `email` ou `message`.

Un JSON mal formé est intercepté par le gestionnaire d'erreurs et renvoie une réponse **400** explicite :

```json
{
  "error": "Le corps de la requête doit être un JSON valide."
}
```

### 4.6 Vérification des routes

Les tests automatisés utilisent le lanceur intégré à Node.js (`node:test`) et l'API `fetch`. Ils démarrent l'application sur un port libre, puis testent chaque route.

Commande :

```bash
npm test
```

Résultat obtenu :

```text
▶ GET / renvoie la page d’accueil HTML
✔ GET / renvoie la page d’accueil HTML (128ms)
✔ GET /about renvoie le nom, l’institution et la version (8ms)
✔ GET /api/users renvoie une liste d’utilisateurs avec id, name et email (13ms)
✔ GET /api/articles renvoie les articles existants (10ms)
✔ POST /api/articles crée un article valide (39ms)
✔ POST /api/articles refuse un titre manquant (5ms)
✔ POST /contact accepte des données valides (9ms)
✔ POST /contact refuse un email manquant (5ms)
✔ POST /contact refuse un message vide ou composé d’espaces (8ms)
✔ POST /contact refuse un JSON mal formé (7ms)
✔ une route inconnue renvoie une 404 JSON (3ms)

ℹ tests 11
ℹ pass 11
ℹ fail 0
```

Tableau récapitulatif :

| #  | Requête testée                          | Résultat attendu | Résultat observé |
| -- | --------------------------------------- | ---------------- | ---------------- |
| 1  | `GET /`                                 | 200 + HTML       | ✅ 200            |
| 2  | `GET /about`                            | 200 + JSON       | ✅ 200            |
| 3  | `GET /api/users`                        | 200 + tableau    | ✅ 200            |
| 4  | `GET /api/articles`                     | 200 + articles   | ✅ 200            |
| 5  | `POST /api/articles` (valide)           | 201              | ✅ 201            |
| 6  | `POST /api/articles` (sans titre)       | 400              | ✅ 400            |
| 7  | `POST /contact` (valide)                | 200              | ✅ 200            |
| 8  | `POST /contact` (sans email)            | 400              | ✅ 400            |
| 9  | `POST /contact` (message vide)          | 400              | ✅ 400            |
| 10 | `POST /contact` (JSON mal formé)        | 400              | ✅ 400            |
| 11 | Route inconnue                          | 404 + JSON       | ✅ 404            |

---

## 5. Exercice 2 — JavaScript moderne (ES6+)

Le fichier `exercices_js.js` regroupe les quatre exercices. Il s'exécute avec :

```bash
node exercices_js.js
```

### A. Déstructuration

```js
const utilisateur = {
  id: 1,
  nom: 'Ali Ben Salah',
  role: 'administrateur',
  email: 'ali.ben.salah@polytechnique.tn',
};

const { nom, role: statut = 'invité' } = utilisateur;

console.log(`Nom : ${nom}`);
console.log(`Statut : ${statut}`);
```

- `nom` est extrait directement.
- `role` est renommé en `statut` grâce à la syntaxe `role: statut`.
- `= 'invité'` définit une valeur par défaut si la propriété `role` est absente.

Un second objet sans propriété `role` est utilisé pour démontrer l'application de la valeur par défaut :

```js
const utilisateurSansRole = { nom: 'Sara Trabelsi' };
const { nom: nomSansRole, role: statutParDefaut = 'invité' } = utilisateurSansRole;
```

Sortie obtenue :

```text
Nom : Ali Ben Salah
Statut : administrateur
Nom : Sara Trabelsi | Statut par défaut : invité (role absent de l'objet)
```

### B. Spread et immutabilité

```js
const technologiesInitiales = ['HTML', 'CSS', 'JavaScript'];
const technologiesEtendues = [...technologiesInitiales, 'React'];
```

Le tableau `technologiesInitiales` n'est jamais modifié : le spread crée un nouveau tableau contenant les éléments de l'ancien, puis `React` est ajouté à la fin.

Sortie obtenue :

```text
Tableau initial  : [ 'HTML', 'CSS', 'JavaScript' ]
Tableau enrichi  : [ 'HTML', 'CSS', 'JavaScript', 'React' ]
Le tableau initial est inchangé : true
```

### C. Méthodes des tableaux

```js
const etudiants = [
  { nom: 'Youssef', note: 16 },
  { nom: 'Aya', note: 18 },
  { nom: 'Karim', note: 11 },
  { nom: 'Inès', note: 15 },
  { nom: 'Mehdi', note: 9 },
];

const etudiantsSelectionnes = etudiants.filter((etudiant) => etudiant.note >= 15);
const nomsEnMajuscules = etudiantsSelectionnes.map((etudiant) => etudiant.nom.toUpperCase());
```

- `filter()` conserve uniquement les étudiants dont la note est supérieure ou égale à 15.
- `map()` transforme ensuite chaque étudiant sélectionné en son nom en majuscules.

Sortie obtenue :

```text
Étudiants avec une note >= 15 : [
  { nom: 'Youssef', note: 16 },
  { nom: 'Aya', note: 18 },
  { nom: 'Inès', note: 15 }
]
Noms en majuscules : [ 'YOUSSEF', 'AYA', 'INÈS' ]
```

### D. Asynchronisme avec `async/await` et `try/catch`

```js
const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const recupererDonneesEtudiant = async (id, doitEchouer = false) => {
  console.log(`⏳ Récupération des données de l'étudiant ${id}...`);
  await attendre(800);

  if (doitEchouer) {
    throw new Error(`Impossible de récupérer les données de l'étudiant ${id}.`);
  }

  return { id, nom: 'Aya', filiere: 'Informatique', note: 18 };
};

const executerExerciceAsynchronisme = async () => {
  try {
    const donnees = await recupererDonneesEtudiant(1);
    console.log('✅ Données reçues :', donnees);
  } catch (erreur) {
    console.error('❌ Erreur :', erreur.message);
  }

  try {
    await recupererDonneesEtudiant(2, true);
  } catch (erreur) {
    console.error('❌ Erreur gérée avec try/catch :', erreur.message);
  }
};
```

La fonction `attendre()` retourne une promesse résolue après un délai, ce qui simule une opération réseau ou une requête en base de données. `await` suspend uniquement l'exécution de la fonction asynchrone, sans bloquer le reste du processus Node.js.

Sortie obtenue :

```text
⏳ Récupération des données de l'étudiant 1...
✅ Données reçues : { id: 1, nom: 'Aya', filiere: 'Informatique', note: 18 }
⏳ Récupération des données de l'étudiant 2...
❌ Erreur gérée avec try/catch : Impossible de récupérer les données de l'étudiant 2.

Fin des exercices JavaScript.
```

---

## 6. Asynchronisme et règle de priorité dans Node.js

### 6.1 Pourquoi Node.js est asynchrone

JavaScript s'exécute sur un seul thread : il ne peut traiter qu'une instruction à la fois. Si une opération lente (lecture de fichier, requête réseau, accès à une base de données) était exécutée de manière bloquante, le serveur entier serait figé jusqu'à la fin de cette opération.

Node.js adopte donc une approche **non bloquante** : l'opération est confiée au système (ou au pool de threads internes), et le thread principal continue à traiter d'autres requêtes. Lorsque le résultat est disponible, un callback ou une promesse est exécuté par la boucle d'événements (*event loop*).

### 6.2 Les trois niveaux de priorité

1. **Code synchrone** : exécuté immédiatement, ligne par ligne, dans la pile d'appels.
2. **Promesses / microtâches** : `Promise.then`, `async/await`, `queueMicrotask`. Elles passent juste après le code synchrone.
3. **Timers et événements d'I/O** : `setTimeout`, `setInterval`, callbacks d'entrée/sortie. Ils passent après les microtâches.

### 6.3 Démonstration

```js
console.log('1 : Début du script (Synchrone)');

setTimeout(() => {
  console.log('2 : Timer (setTimeout)');
}, 0);

Promise.resolve().then(() => {
  console.log('3 : Promesse résolue (Prioritaire)');
});

console.log('4 : Fin du script (Synchrone)');
```

Ordre d'affichage :

```text
1 : Début du script (Synchrone)
4 : Fin du script (Synchrone)
3 : Promesse résolue (Prioritaire)
2 : Timer (setTimeout)
```

Explication :

- `1` et `4` sont synchrones : ils s'exécutent immédiatement.
- La promesse est placée dans la file des microtâches. Même avec un délai de `0 ms`, le timer doit attendre la fin des microtâches.
- `3` s'affiche donc avant `2`.

Cette règle est essentielle pour Express : un `await` bien utilisé libère le thread pendant l'attente, ce qui permet au serveur de répondre à d'autres clients en parallèle.

---

## 7. Tests Postman et captures d'écran

Une collection Postman prête à importer est fournie :

```text
docs/postman/api-blog-mern.postman_collection.json
```

Elle contient les requêtes des routes de base et de l'exercice 1, avec des assertions automatiques (`pm.test`) sur les statuts et les champs importants.

Procédure :

1. lancer le serveur avec `npm run dev` ;
2. importer la collection dans Postman ;
3. vérifier que la variable `baseUrl` vaut `http://localhost:3000` ;
4. exécuter les requêtes ;
5. enregistrer les captures d'écran dans `docs/captures/` en suivant les noms indiqués dans `docs/captures/README.md`.

Les traces textuelles complètes des échanges HTTP (statut, en-têtes et corps JSON) figurent dans les sections 4.2 à 4.4 du présent compte-rendu. Les tests automatisés de la section 4.6 constituent une preuve reproductible du bon fonctionnement des routes.

---

## 8. Conclusion

Ce TP a permis de :

- mettre en place un serveur Express fonctionnel et organisé ;
- conserver les routes de base du TP tout en ajoutant `GET /about`, `GET /api/users` et `POST /contact` ;
- valider les entrées côté serveur et renvoyer les statuts HTTP adaptés (200, 201, 400, 404) ;
- comprendre le rôle central de `express.json()` dans le traitement des requêtes JSON ;
- pratiquer la déstructuration, le spread, `filter`, `map`, `async/await` et `try/catch` ;
- vérifier le comportement de l'API avec des tests automatisés et une collection Postman.

L'ensemble des 11 tests automatisés passe avec succès. Le projet est prêt pour la séance suivante, qui pourra introduire MongoDB et Mongoose pour remplacer le stockage en mémoire.
