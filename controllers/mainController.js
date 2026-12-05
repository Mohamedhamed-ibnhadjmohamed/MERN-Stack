// Français : Ce contrôleur conserve les routes générales du projet (accueil, à propos, contact).
// Derja : Houni 7atina les routes mta3 l'accueil, /about w /contact, bech server.js yebqa ghir configuration.

const { estNonVide } = require('../utils/validators');

const APP_NAME = 'API Blog MERN';
const APP_VERSION = '1.0.0';
const INSTITUTION = 'École Polytechnique de Sousse';
const DEVELOPER_NAME = 'Mohamedhamed Ibnhadjmohamed';

// Français : Route d'accueil pour vérifier que le serveur modulaire répond.
// Derja : Route d'accueil bech nchoufou elli el serveur modulaire yekhdem.
const getHome = (req, res) => {
  res.status(200).json({
    message: 'API du Blog - Serveur Modulaire Opérationnel (SoC)',
  });
};

// Français : Renvoie les métadonnées de l'application.
// Derja : Tarja3 esm l'application, esm el développeur, l'école w version.
const getAbout = (req, res) => {
  res.status(200).json({
    name: APP_NAME,
    developer: DEVELOPER_NAME,
    institution: INSTITUTION,
    version: APP_VERSION,
  });
};

// Français : Valide et confirme la réception d'un message de contact.
// Derja : Nverifiw email w message, ken kol chay mriguel narja3ou confirmation.
const postContact = (req, res) => {
  const { email, message } = req.body ?? {};

  if (!estNonVide(email) || !estNonVide(message)) {
    return res.status(400).json({
      error: 'Les champs "email" et "message" sont obligatoires et ne peuvent pas être vides.',
    });
  }

  return res.status(200).json({
    message: 'Merci, votre message a bien été reçu',
  });
};

module.exports = { getHome, getAbout, postContact };
