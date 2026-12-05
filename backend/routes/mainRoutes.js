// Français : Ce routeur regroupe les routes générales conservées depuis les séances précédentes.
// Derja : El routeur hedha yjam3 les routes générales elli 7afadhna 3lihom mel séances elli fatet.

const express = require('express');
const router = express.Router();
const mainController = require('../controllers/mainController');

// GET /
router.get('/', mainController.getHome);

// GET /about
router.get('/about', mainController.getAbout);

// POST /contact
router.post('/contact', mainController.postContact);

module.exports = router;
