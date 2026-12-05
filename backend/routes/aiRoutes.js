// Français : Routeur Express dédié à l'IA Gemini (proxy BFF sécurisé).
// Derja : Router mta3 IA; Express ykallem Gemini fel serveur w y7mi el clé.

const express = require('express');
const { protect } = require('../src/middlewares/authMiddleware');
const { genererBrouillon, resumerArticle } = require('../src/services/geminiService');

const router = express.Router();

// 1. POST /api/ai/draft (protégée par JWT protect).
// Derja : Route hedhi ma7mya b protect; lezm token bech tgeneri brouillon.
router.post('/draft', protect, async (req, res) => {
  const { titre, title } = req.body ?? {};
  const sujet = (titre || title || '').trim();

  if (sujet.length < 3) {
    return res.status(400).json({ message: 'Titre requis (3 caracteres min).' });
  }

  try {
    const brouillon = await genererBrouillon(sujet);
    return res.status(200).json({ brouillon });
  } catch (err) {
    console.error('[AI draft] Erreur Gemini:', err.message);
    return res.status(502).json({ message: 'Erreur lors de la generation Gemini.' });
  }
});

// 2. POST /api/ai/summarize (synthèse JSON en 3 points clés).
// Derja : Route hedhi trajja3 résumé JSON (points + tempsLecture).
router.post('/summarize', async (req, res) => {
  const { titre, title, contenu, content } = req.body ?? {};
  const sujet = (titre || title || 'Article MERN').trim();
  const texte = (contenu || content || '').trim();

  if (texte.length < 30) {
    return res.status(400).json({ message: 'Contenu trop court pour un resume.' });
  }

  try {
    const synthese = await resumerArticle(sujet, texte);
    return res.status(200).json(synthese);
  } catch (err) {
    console.error('[AI summarize] Erreur Gemini:', err.message);
    return res.status(502).json({ message: 'Erreur lors de la synthese Gemini.' });
  }
});

module.exports = router;
