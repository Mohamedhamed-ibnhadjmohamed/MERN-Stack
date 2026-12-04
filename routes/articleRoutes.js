// Français : Le routeur associe les verbes HTTP et les chemins aux fonctions du contrôleur.
// Derja : El routeur yrabt el méthodes HTTP b les fonctions mta3 l'articleController.

const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');

// Français : Le préfixe /api/articles est défini dans server.js; ici, '/' représente la racine de la ressource.
// Derja : El préfixe /api/articles mawjoud fel server.js; houni '/' y3ni racine mta3 les articles.

// GET /api/articles
router.get('/', articleController.getAllArticles);

// GET /api/articles/:id
router.get('/:id', articleController.getArticleById);

// POST /api/articles
router.post('/', articleController.createArticle);

// PUT /api/articles/:id
router.put('/:id', articleController.updateArticle);

// DELETE /api/articles/:id
router.delete('/:id', articleController.deleteArticle);

module.exports = router;
