// Français : Le routeur associe les verbes HTTP aux contrôleurs d'articles sécurisés.
// Derja : El routeur yrabt les routes mta3 les articles m3a les contrôleurs, m3a protection JWT.

const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');
const { protect } = require('../src/middlewares/authMiddleware');

// Français : Le préfixe /api/articles est défini dans server.js.
// Derja : El préfixe /api/articles mawjoud fel server.js; houni hna f racine mta3 les articles.

// Consultation publique
// Derja : El lecture mta3 les articles mawjouda l kol wa7ed.
router.get('/', articleController.getAllArticles);

// Exercice 2 : route personnelle déclarée AVANT /:id pour éviter le conflit de routage.
// Derja : /my-articles lezm yji 9bal /:id, sinon Express yefhemha kima id.
router.get('/my-articles', protect, articleController.getMyArticles);

router.get('/:id', articleController.getArticleById);

// Écritures protégées : l'auteur vient de req.user, pas du body.
// Derja : El création/modification/suppression lezm token; l'auteur yji mel token.
router.post('/', protect, articleController.createArticle);
router.put('/:id', protect, articleController.updateArticle);
router.delete('/:id', protect, articleController.deleteArticle);

module.exports = router;
