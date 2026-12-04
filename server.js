const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Informations générales de l'application
// Français : Ces constantes centralisent les métadonnées renvoyées par GET /about.
// Derja : Houni 7atina les informations mta3 l'application fi blasa wa7da bech nbadlouhom bsohoula.
const APP_NAME = 'API Blog MERN';
const APP_VERSION = '1.0.0';
const INSTITUTION = 'École Polytechnique de Sousse';
const DEVELOPER_NAME = 'Mohamedhamed Ibnhadjmohamed';

// Français : Active la lecture du corps JSON et le place dans req.body.
// Derja : Houni Express y9ra el JSON elli yji mel client w y7otou fi req.body.
app.use(express.json());

// Français : Middleware de journalisation de chaque requête HTTP.
// Derja : Houni nloggiw kol requête bech n3arfou chnoua yji l server.
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`);
  next(); // Toujours appeler next() pour continuer !
});

// Données stockées en mémoire (elles seront persistées avec MongoDB plus tard).
// Français : Les données reviennent à leur état initial à chaque redémarrage du serveur.
// Derja : El données hedhom mazel fel mémoire, donc yomrjou kima kanou ki n3awdou nabdhou server.
const articles = [
  { id: 1, title: 'Bienvenue sur le blog', author: 'Admin' },
  { id: 2, title: 'Mon premier serveur Express', author: 'Aya' },
  { id: 3, title: 'Tester une API avec Postman', author: 'Aya' },
];

// Français : Compteur utilisé pour attribuer un identifiant unique au prochain article.
// Derja : El compteur hedha bech na3tiw id jdid l kol article nzidouh.
let prochainId = 4;

const users = [
  { id: 1, name: 'Youssef Ben Ali', email: 'youssef.benali@polytechnique.tn' },
  { id: 2, name: 'Aya Trabelsi', email: 'aya.trabelsi@polytechnique.tn' },
  { id: 3, name: 'Karim Mansour', email: 'karim.mansour@polytechnique.tn' },
];

// Route GET racine
// Français : Route d'accueil conservée depuis la Semaine 1.
// Derja : Route GET / bech njarbooha mel navigateur, tarja3 HTML.
app.get('/', (req, res) => {
  res.status(200).send('<h1>API Blog MERN opérationnelle</h1>');
});

// Route GET : informations sur l'application
// Français : Renvoie le nom de l'application, le développeur, l'institution et la version.
// Derja : Route /about tarja3 esm l'application, esm el développeur w version.
app.get('/about', (req, res) => {
  res.status(200).json({
    name: APP_NAME,
    developer: DEVELOPER_NAME,
    institution: INSTITUTION,
    version: APP_VERSION,
  });
});

// Route GET : liste des utilisateurs, avec filtre optionnel ?name=...
// Français : Sans filtre, la route renvoie les trois utilisateurs. Avec ?name=Aya, elle filtre par nom.
// Derja : Nverifiw ken el client 7at filtre ?name=..., sinon narja3ou el liste kemla.
app.get('/api/users', (req, res) => {
  const nomRecherche = typeof req.query.name === 'string' ? req.query.name.trim() : '';

  // Français : La comparaison est insensible à la casse et accepte une partie du nom.
  // Derja : Nqarnou b sans majuscules/minuscules bech el filtre yebda sahel.
  const resultat = nomRecherche
    ? users.filter((utilisateur) =>
        utilisateur.name.toLowerCase().includes(nomRecherche.toLowerCase()),
      )
    : users;

  res.status(200).json(resultat);
});

// Route GET : un utilisateur par son identifiant
// Français : L'identifiant arrive en texte dans l'URL, on le convertit avec Number().
// Derja : El id yji texte mel URL, donc nconvertiwah b Number() 9bal ma nqarnouh.
app.get('/api/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const utilisateur = users.find((user) => user.id === id);

  if (!utilisateur) {
    return res.status(404).json({ error: `Utilisateur ${id} introuvable` });
  }

  return res.status(200).json(utilisateur);
});

// Route GET : consulter tous les articles, avec filtre optionnel ?author=...
// Français : Sans query, tous les articles sont renvoyés. Avec ?author=Aya, seuls ceux d'Aya le sont.
// Derja : Ken el client 7at ?author=..., narja3ou ghir les articles mta3 had l'auteur.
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

// Route GET : un article par son identifiant
// Français : On cherche l'article avec find(). S'il n'existe pas, on répond 404.
// Derja : Houni nlawjou 3al article b id mte3ou; ken ma l9inehch narja3ou 404.
app.get('/api/articles/:id', (req, res) => {
  const id = Number(req.params.id);
  const article = articles.find((element) => element.id === id);

  if (!article) {
    return res.status(404).json({ error: `Article ${id} introuvable` });
  }

  return res.status(200).json(article);
});

// Route POST : ajouter un nouvel article
// Français : Le titre et l'auteur sont obligatoires. L'identifiant est attribué automatiquement.
// Derja : Le titre w l'auteur zouz obligatoires; ken wa7ed na9es narja3ou 400.
app.post('/api/articles', (req, res) => {
  const { title, author } = req.body ?? {};

  const titreValide = typeof title === 'string' && title.trim() !== '';
  const auteurValide = typeof author === 'string' && author.trim() !== '';

  if (!titreValide || !auteurValide) {
    return res.status(400).json({
      error: "Le titre et l'auteur sont obligatoires.",
    });
  }

  // Français : On construit le nouvel article puis on incrémente le compteur d'identifiants.
  // Derja : Nzidou article jdid fel tableau w nzidou el compteur mta3 les ids.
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

// Route POST : recevoir un message de contact
// Français : L'email et le message sont obligatoires et ne doivent pas être vides.
// Derja : Email w message zouz obligatoires; ken wa7ed feragh narja3ou 400.
app.post('/contact', (req, res) => {
  const { email, message } = req.body ?? {};

  const emailValide = typeof email === 'string' && email.trim() !== '';
  const messageValide = typeof message === 'string' && message.trim() !== '';

  if (!emailValide || !messageValide) {
    return res.status(400).json({
      error: 'Les champs "email" et "message" sont obligatoires et ne peuvent pas être vides.',
    });
  }

  // Français : Le message de confirmation reprend exactement celui demandé dans le TP.
  // Derja : Ken kol chay mriguel, narja3ou 200 w confirmation.
  return res.status(200).json({
    message: 'Merci, votre message a bien été reçu',
  });
});

// Route inconnue
// Français : Toute URL non déclarée renvoie une réponse JSON 404.
// Derja : Route ma mawjoudach -> 404 JSON.
app.use((req, res) => {
  res.status(404).json({ error: 'Route introuvable.' });
});

// Gestion centralisée des erreurs (dont le JSON mal formé)
// Français : Ce middleware attrape les erreurs de parsing JSON et les erreurs internes.
// Derja : Ken sar erreur fel JSON, narja3ou message wad7a 400.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'Le corps de la requête doit être un JSON valide.',
    });
  }

  console.error(err);
  return res.status(500).json({ error: 'Erreur interne du serveur.' });
});

// Démarrer le serveur uniquement lorsque le fichier est exécuté directement
// Français : L'export permet aux tests de démarrer l'application sur un port libre.
// Derja : Houni nbdaw el serveur ghir ki nchoufouh yemchi direct, w l'export yet3mil test.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Serveur disponible sur http://localhost:${PORT}`);
  });
}

// Export de l'application pour les tests automatisés
module.exports = app;
