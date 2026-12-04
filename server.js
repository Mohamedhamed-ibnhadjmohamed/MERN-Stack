const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

const APP_NAME = 'API Blog MERN';
const APP_VERSION = '1.0.0';
const INSTITUTION = 'École Polytechnique de Sousse';

// 1. Activer le décodage du corps JSON des requêtes
app.use(express.json());

// 2. Middleware pour afficher les requêtes dans la console
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`);
  next(); // Toujours appeler next() pour continuer !
});

// Liste d'articles stockée en mémoire
const articles = [
  { id: 1, title: 'Introduction à la Stack MERN', author: 'Admin' },
  { id: 2, title: "Comprendre l'asynchronisme", author: 'Admin' },
];

// Liste d'utilisateurs fictifs stockée en mémoire
const users = [
  { id: 1, name: 'Youssef Ben Ali', email: 'youssef.benali@polytechnique.tn' },
  { id: 2, name: 'Aya Trabelsi', email: 'aya.trabelsi@polytechnique.tn' },
  { id: 3, name: 'Karim Mansour', email: 'karim.mansour@polytechnique.tn' },
];

// Route GET racine
app.get('/', (req, res) => {
  res.status(200).send('<h1>API Blog MERN opérationnelle</h1>');
});

// Route GET : informations sur l'application
app.get('/about', (req, res) => {
  res.status(200).json({
    name: APP_NAME,
    institution: INSTITUTION,
    version: APP_VERSION,
  });
});

// Route GET : liste des utilisateurs fictifs
app.get('/api/users', (req, res) => {
  res.status(200).json(users);
});

// Route GET : consulter tous les articles
app.get('/api/articles', (req, res) => {
  res.status(200).json({
    total: articles.length,
    articles,
  });
});

// Route POST : ajouter un nouvel article
app.post('/api/articles', (req, res) => {
  const { title, author = 'Anonyme' } = req.body ?? {};

  // Vérifier la présence du titre
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({
      error: "Le titre de l'article est obligatoire.",
    });
  }

  const newArticle = {
    id: Date.now(),
    title: title.trim(),
    author: typeof author === 'string' && author.trim() !== '' ? author.trim() : 'Anonyme',
  };

  articles.push(newArticle);

  return res.status(201).json({
    message: 'Article créé avec succès !',
    article: newArticle,
  });
});

// Route POST : recevoir un message de contact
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

// Route inconnue
app.use((req, res) => {
  res.status(404).json({ error: 'Route introuvable.' });
});

// Gestion centralisée des erreurs (dont le JSON mal formé)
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
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Serveur disponible sur http://localhost:${PORT}`);
  });
}

// Export de l'application pour les tests automatisés
module.exports = app;
