# Compte-rendu — TP MERN Semaine 2

**Formation :** MERN Stack
**Établissement :** École Polytechnique de Sousse
**Étudiant :** Mohamedhamed Ibnhadjmohamed
**Support utilisé :** `S1_Seance_Interactive.pdf` — « Séance 1 : mon premier serveur Express »
**Projet :** API Blog MERN
**Branche Git :** `Semaine-2`

> **Note sur la numérotation :** le support fourni pour cette séance s'intitule « Séance 1 » et non « Séance 2 ». Aucun fichier `S2_Seance_Interactive.pdf` n'était disponible dans le dossier du projet. Conformément à la consigne de l'étudiant, ce PDF est utilisé comme support officiel de la Semaine 2. Le compte-rendu de la Semaine 1 est conservé dans `docs/compte-rendu-semaine-1.md`.

---

## 1. Introduction

Ce TP prolonge le travail de la Semaine 1. L'objectif est de compléter l'API Express du blog avec :

- la lecture d'un article ou d'un utilisateur par son identifiant (`req.params`) ;
- le filtrage des listes avec des paramètres d'URL (`req.query`) ;
- une validation plus complète lors de la création d'un article ;
- une route de contact conforme au message de confirmation demandé ;
- des exercices JavaScript portant sur la déstructuration, `find`, `filter`, `map` et les fonctions fléchées.

Le serveur reste volontairement contenu dans `server.js`, comme demandé dans le support. Les données sont encore stockées en mémoire ; la persistance MongoDB n'est pas abordée dans cette séance.

---

## 2. Objectifs du TP

1. Relire et comprendre le cycle requête / réponse HTTP.
2. Lire les données envoyées dans l'URL, les paramètres de requête et le corps JSON.
3. Utiliser `req.params`, `req.query` et `req.body` au bon endroit.
4. Utiliser `Number()` pour convertir un identifiant d'URL en nombre.
5. Utiliser `find()` pour chercher un élément et `filter()` pour en garder plusieurs.
6. Renvoyer les codes HTTP adaptés : `200`, `201`, `400`, `404`.
7. Tester les routes avec Postman et avec des tests automatisés.
8. Conserver un historique Git propre avec une branche dédiée à la Semaine 2.

---

## 3. Analyse de l'existant

Le projet de la Semaine 1 contenait déjà :

- `server.js` avec `GET /`, `GET /about`, `GET /api/users`, `GET /api/articles` et `POST /api/articles` ;
- `POST /contact` avec validation ;
- `express.json()` et un middleware de journalisation ;
- `exercices_js.js` avec déstructuration, spread, `filter`/`map` et asynchronisme ;
- 11 tests automatisés ;
- une collection Postman et un compte-rendu.

Les routes et fonctionnalités existantes ont été conservées. Les ajouts de la Semaine 2 complètent le serveur sans supprimer les acquis de la Semaine 1.

---

## 4. Exercice 1 — Compléter l'API

### 4.1 Route `GET /about`

La route renvoie le nom de l'application, le nom du développeur, l'institution et la version. Le champ `developer` répond à la demande « votre nom » du support, tout en conservant `institution` de la Semaine 1.

```js
app.get('/about', (req, res) => {
  res.status(200).json({
    name: APP_NAME,
    developer: DEVELOPER_NAME,
    institution: INSTITUTION,
    version: APP_VERSION,
  });
});
```

**Résultat réel observé :**

```http
GET /about
HTTP/1.1 200 OK
```

```json
{
  "name": "API Blog MERN",
  "developer": "Mohamedhamed Ibnhadjmohamed",
  "institution": "École Polytechnique de Sousse",
  "version": "1.0.0"
}
```

> 📷 **Capture à insérer :** `docs/captures/semaine-2/01-get-about.png`
> Description : Postman, méthode GET, URL `/about`, statut 200 et JSON affiché.

### 4.2 Route `GET /api/users`

La route renvoie les trois utilisateurs stockés dans la constante `users`, avec `id`, `name` et `email`.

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

**Résultat réel observé :** statut `200`, tableau de trois objets.

> 📷 **Capture à insérer :** `docs/captures/semaine-2/02-get-users.png`
> Description : liste des trois utilisateurs dans Postman.

### 4.3 Route `GET /api/users/:id`

L'identifiant est récupéré avec `req.params.id`. Il arrive sous forme de texte, donc on le convertit avec `Number()` avant de le comparer aux identifiants numériques.

```js
app.get('/api/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const utilisateur = users.find((user) => user.id === id);

  if (!utilisateur) {
    return res.status(404).json({ error: `Utilisateur ${id} introuvable` });
  }

  return res.status(200).json(utilisateur);
});
```

**Cas de succès — `GET /api/users/1` :**

```http
HTTP/1.1 200 OK
```

```json
{
  "id": 1,
  "name": "Youssef Ben Ali",
  "email": "youssef.benali@polytechnique.tn"
}
```

**Cas d'erreur — `GET /api/users/999` :**

```http
HTTP/1.1 404 Not Found
```

```json
{
  "error": "Utilisateur 999 introuvable"
}
```

> 📷 **Captures à insérer :**
> `docs/captures/semaine-2/03-get-user-1.png` (succès)
> `docs/captures/semaine-2/04-get-user-999.png` (erreur 404)

### 4.4 Bonus — Filtre `GET /api/users?name=Aya`

Le paramètre `name` est lu dans `req.query`. La comparaison est insensible à la casse et accepte une partie du nom, ce qui permet à `?name=Aya` de retrouver « Aya Trabelsi ».

```js
app.get('/api/users', (req, res) => {
  const nomRecherche = typeof req.query.name === 'string' ? req.query.name.trim() : '';

  const resultat = nomRecherche
    ? users.filter((utilisateur) =>
        utilisateur.name.toLowerCase().includes(nomRecherche.toLowerCase()),
      )
    : users;

  res.status(200).json(resultat);
});
```

**Résultat réel observé pour `GET /api/users?name=Aya` :**

```json
[
  {
    "id": 2,
    "name": "Aya Trabelsi",
    "email": "aya.trabelsi@polytechnique.tn"
  }
]
```

> 📷 **Capture à insérer :** `docs/captures/semaine-2/05-get-users-filter-name.png`

### 4.5 Route `GET /api/articles/:id`

La route utilise `find()` et renvoie un article précis ou une erreur 404.

```js
app.get('/api/articles/:id', (req, res) => {
  const id = Number(req.params.id);
  const article = articles.find((element) => element.id === id);

  if (!article) {
    return res.status(404).json({ error: `Article ${id} introuvable` });
  }

  return res.status(200).json(article);
});
```

**Cas de succès — `GET /api/articles/2` :**

```http
HTTP/1.1 200 OK
```

```json
{
  "id": 2,
  "title": "Mon premier serveur Express",
  "author": "Aya"
}
```

**Cas d'erreur — `GET /api/articles/99` :**

```http
HTTP/1.1 404 Not Found
```

```json
{
  "error": "Article 99 introuvable"
}
```

> 📷 **Captures à insérer :**
> `docs/captures/semaine-2/06-get-article-2.png` (succès)
> `docs/captures/semaine-2/07-get-article-99.png` (erreur 404)

### 4.6 Filtre `GET /api/articles?author=Aya`

Le filtre est appliqué avec `filter()`. L'API renvoie un objet contenant `total` et `articles`.

```js
app.get('/api/articles', (req, res) => {
  const auteurRecherche = typeof req.query.author === 'string' ? req.query.author.trim() : '';

  const resultat = auteurRecherche
    ? articles.filter((article) => article.author.toLowerCase() === auteurRecherche.toLowerCase())
    : articles;

  res.status(200).json({
    total: resultat.length,
    articles: resultat,
  });
});
```

**Résultat réel observé pour `GET /api/articles?author=Aya` :** `total: 2`, avec les articles 2 et 3.

> 📷 **Capture à insérer :** `docs/captures/semaine-2/08-get-articles-filter-author.png`

### 4.7 Route `POST /api/articles`

Le support impose que `title` et `author` soient tous les deux présents. L'identifiant est attribué automatiquement à partir du compteur `prochainId`.

```js
let prochainId = 4;

app.post('/api/articles', (req, res) => {
  const { title, author } = req.body ?? {};

  const titreValide = typeof title === 'string' && title.trim() !== '';
  const auteurValide = typeof author === 'string' && author.trim() !== '';

  if (!titreValide || !auteurValide) {
    return res.status(400).json({
      error: "Le titre et l'auteur sont obligatoires.",
    });
  }

  const nouvelArticle = {
    id: prochainId,
    title: title.trim(),
    author: author.trim(),
  };

  prochainId += 1;
  articles.push(nouvelArticle);

  return res.status(201).json({
    message: 'Article créé',
    article: nouvelArticle,
  });
});
```

**Cas de succès — `POST /api/articles` :**

Corps envoyé :

```json
{
  "title": "Mon premier article MERN",
  "author": "Youssef"
}
```

Réponse réelle :

```http
HTTP/1.1 201 Created
```

```json
{
  "message": "Article créé",
  "article": {
    "id": 4,
    "title": "Mon premier article MERN",
    "author": "Youssef"
  }
}
```

L'article créé est bien accessible avec `GET /api/articles/4` (statut `200`).

**Cas d'erreur — auteur manquant :** statut `400`, message `Le titre et l'auteur sont obligatoires.`

> 📷 **Captures à insérer :**
> `docs/captures/semaine-2/09-post-article-success.png`
> `docs/captures/semaine-2/10-post-article-error.png`

### 4.8 Route `POST /contact`

La route vérifie que `email` et `message` sont présents et non vides. Le message de confirmation reprend exactement celui demandé dans le support.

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
    message: 'Merci, votre message a bien été reçu',
  });
});
```

**Cas de succès — `POST /contact` :**

```http
HTTP/1.1 200 OK
```

```json
{
  "message": "Merci, votre message a bien été reçu"
}
```

**Cas d'erreur — email manquant :** statut `400` avec un message explicite.

> 📷 **Captures à insérer :**
> `docs/captures/semaine-2/11-post-contact-success.png`
> `docs/captures/semaine-2/12-post-contact-error.png`

---

## 5. Exercice 2 — Notions JavaScript de la séance

Le code a été ajouté dans `exercices_js.js` sans supprimer les exercices de la Semaine 1.

```js
const produits = [
  { nom: 'Clavier', prix: 45 },
  { nom: 'Écran', prix: 320 },
  { nom: 'Souris', prix: 25 },
];

// 1. Déstructuration du premier produit
const { nom: nomPremierProduit, prix: prixPremierProduit } = produits[0];
console.log(nomPremierProduit, prixPremierProduit);

// 2. find() : retrouver la souris
const souris = produits.find((produit) => produit.nom === 'Souris');
console.log(souris.prix);

// 3. filter() : garder les produits à moins de 100
const produitsAbordables = produits.filter((produit) => produit.prix < 100);
console.log(produitsAbordables);

// 4. Fonction fléchée avec remise de 10 %
const avecRemise = (prix) => prix - prix * 0.1;
console.log(avecRemise(320));

// Bonus : map() sur les noms
const nomsProduitsEnMajuscules = produits.map((produit) => produit.nom.toUpperCase());
console.log('Bonus map :', nomsProduitsEnMajuscules);
```

**Sortie réelle observée :**

```text
--- Exercice 2 (PDF) : produits ---
Clavier 45
25
[ { nom: 'Clavier', prix: 45 }, { nom: 'Souris', prix: 25 } ]
288
Bonus map : [ 'CLAVIER', 'ÉCRAN', 'SOURIS' ]
```

Les quatre sorties demandées sont conformes :

- `Clavier 45` : déstructuration du premier produit ;
- `25` : prix de la souris trouvée avec `find()` ;
- tableau des produits à moins de 100 ;
- `288` : `320 - 10 %`.

---

## 6. Technologies et méthodes utilisées

| Élément | Utilisation |
| ------- | ----------- |
| Express.js | Déclaration des routes GET et POST |
| `req.params` | Lecture des identifiants `/api/articles/:id` et `/api/users/:id` |
| `req.query` | Lecture des filtres `?author=` et `?name=` |
| `req.body` | Lecture du JSON envoyé en POST |
| `express.json()` | Conversion du corps JSON en objet JavaScript |
| `Number()` | Conversion des identifiants d'URL en nombres |
| `find()` | Recherche d'un article ou d'un utilisateur unique |
| `filter()` | Sélection de plusieurs articles, utilisateurs ou produits |
| `map()` | Transformation des noms en majuscules |
| Déstructuration | Extraction de `title`, `author`, `email`, `message`, `nom`, `prix` |
| Fonctions fléchées | Callbacks des routes et fonction `avecRemise` |
| `async/await` | Exercice conservé de la Semaine 1 |
| `node:test` | Tests automatisés de l'API |
| Postman | Vérification manuelle et démonstration |

---

## 7. Tests réellement exécutés

### 7.1 Tests automatisés

Commande :

```bash
npm test
```

Résultat réel :

```text
✔ GET / renvoie la page d’accueil HTML
✔ GET /about renvoie le nom, le développeur, l’institution et la version
✔ GET /api/users renvoie les trois utilisateurs avec id, name et email
✔ GET /api/users?name=Aya filtre les utilisateurs par nom
✔ GET /api/users/1 renvoie l’utilisateur demandé
✔ GET /api/users/999 renvoie 404 si l’utilisateur est absent
✔ GET /api/articles renvoie les trois articles initiaux
✔ GET /api/articles?author=Aya filtre par auteur
✔ GET /api/articles?author=Omar renvoie une liste vide
✔ GET /api/articles/2 renvoie l’article demandé
✔ GET /api/articles/99 renvoie 404 si l’article est absent
✔ POST /api/articles crée un article avec un identifiant automatique
✔ GET /api/articles affiche l’article créé
✔ POST /api/articles refuse un titre ou un auteur manquant
✔ POST /contact accepte des données valides et renvoie le message exact
✔ POST /contact refuse un email manquant
✔ POST /contact refuse un message vide ou composé d’espaces
✔ POST /contact refuse un JSON mal formé
✔ une route inconnue renvoie une 404 JSON

ℹ tests 19
ℹ pass 19
ℹ fail 0
```

### 7.2 Vérifications HTTP manuelles

| Requête | Statut observé | Résultat |
| ------- | -------------- | -------- |
| `GET /about` | 200 | nom, développeur, institution, version |
| `GET /api/users` | 200 | 3 utilisateurs |
| `GET /api/users?name=Aya` | 200 | 1 utilisateur : Aya Trabelsi |
| `GET /api/users/1` | 200 | utilisateur 1 |
| `GET /api/users/999` | 404 | `Utilisateur 999 introuvable` |
| `GET /api/articles` | 200 | `total: 3` |
| `GET /api/articles?author=Aya` | 200 | `total: 2` |
| `GET /api/articles/2` | 200 | article 2 |
| `GET /api/articles/99` | 404 | `Article 99 introuvable` |
| `POST /api/articles` (valide) | 201 | article id 4 créé |
| `GET /api/articles/4` | 200 | article créé retrouvé |
| `POST /api/articles` (sans auteur) | 400 | message de validation |
| `POST /contact` (valide) | 200 | message de confirmation exact |
| `POST /contact` (sans email) | 400 | message d'erreur |

### 7.3 Prédictions et observations

**Type de `req.params.id` :**

- Prédiction : le `2` de `/api/articles/2` arrive sous forme de texte, `"2"`.
- Observation : la conversion `Number(req.params.id)` est nécessaire. Sans conversion, `"2" === 2` est faux et l'article ne serait pas trouvé. Le code final renvoie bien l'article 2.

**Prédictions sur les filtres d'articles :**

| URL | Total prédit | Total observé |
| --- | ------------ | ------------- |
| `/api/articles` | 3 | 3 |
| `/api/articles?author=Aya` | 2 | 2 |
| `/api/articles?author=Omar` | 0 | 0 |

**Prédictions sur les statuts HTTP :**

| Requête | Statut prédit | Statut observé |
| ------- | ------------- | -------------- |
| `GET /api/articles` | 200 | 200 |
| `POST /api/articles` (valide) | 201 | 201 |
| `GET /api/articles/4` | 200 | 200 |
| `POST /api/articles` (sans auteur) | 400 | 400 |
| `GET /api/articles/99` | 404 | 404 |

Aucun écart n'a été constaté entre les prédictions et les résultats observés.

---

## 8. Difficultés rencontrées et solutions

| Difficulté | Solution |
| ---------- | -------- |
| Aucun PDF `S2_Seance_Interactive.pdf` dans le projet | Le PDF `S1_Seance_Interactive.pdf` a été utilisé comme support, conformément à la consigne de l'étudiant, avec une note explicite dans le README et le compte-rendu. |
| Nom de branche `Semaine 2` refusé par Git | Git interdit les espaces dans les références. La branche a été nommée `Semaine-2`. |
| `?name=Aya` ne correspond pas au nom complet « Aya Trabelsi » | Le filtre utilise une comparaison insensible à la casse avec `includes()` pour accepter une partie du nom. |
| Le message de `POST /contact` de la Semaine 1 différait du PDF | Le message exact demandé a été appliqué et les tests ont été mis à jour. |
| `POST /api/articles` acceptait un auteur absent en Semaine 1 | La validation exige désormais `title` et `author`, conformément au support de la séance. |
| Les captures Postman ne peuvent pas être générées automatiquement | Les réponses HTTP réelles sont documentées sous forme de texte et des emplacements précis sont prévus pour les captures. Aucune capture n'a été inventée. |

---

## 9. Captures d'écran à ajouter

Les captures doivent être enregistrées dans `docs/captures/semaine-2/`. La liste et les noms attendus sont détaillés dans `docs/captures/semaine-2/README.md`.

Captures minimales demandées par le support :

- `GET /about` ;
- `GET /api/users` ;
- `GET /api/users/1` et `GET /api/users/999` ;
- `GET /api/users?name=Aya` ;
- `GET /api/articles?author=Aya` ;
- `GET /api/articles/2` et `GET /api/articles/99` ;
- `POST /api/articles` cas valide et cas d'erreur ;
- `POST /contact` cas valide et cas d'erreur.

> Aucune capture d'écran n'a été fabriquée ou simulée dans ce compte-rendu. Les résultats ci-dessus proviennent de tests réels exécutés dans le terminal.

---

## 10. Conclusion

La Semaine 2 est complète :

- les routes de la Semaine 1 sont conservées ;
- l'API lit désormais les identifiants, les filtres et les corps JSON ;
- les erreurs `400` et `404` sont gérées avec des messages JSON ;
- les exercices JavaScript du PDF produisent les sorties attendues ;
- 19 tests automatisés passent ;
- la collection Postman et la documentation sont à jour ;
- le travail est isolé sur la branche `Semaine-2` sans écraser l'historique de la Semaine 1.

Les données restant en mémoire, la prochaine étape logique sera leur persistance avec MongoDB et Mongoose.

---

## Annexe — Commandes utiles

```bash
npm install        # installer les dépendances
npm run dev        # lancer le serveur avec nodemon
npm start          # lancer le serveur simplement
npm run exercices  # exécuter les exercices JavaScript
npm test           # lancer les 19 tests automatisés
```

```bash
git switch Semaine-2
git status
git log --oneline --decorate
```
