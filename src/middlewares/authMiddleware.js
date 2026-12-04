// Français : Ce fichier contient les sentinelles qui protègent les routes privées de l'API.
// Derja : Houni 7atina les gardiens mta3 l'API : wa7ed yverifi el token, l'akhor yverifi el rôle.

const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// 1. protect : vérifie le JWT et injecte l'utilisateur connecté dans req.user.
// Français : Sans token valide, aucune route privée ne doit être exécutée.
// Derja : Ken el token mch mawjoud wala mch valide, el route privée ma temchich.
const protect = async (req, res, next) => {
  const authorisation = req.headers.authorization;

  // Français : L'en-tête doit exister et commencer par le préfixe "Bearer".
  // Derja : Lezm el header ykoun mawjoud w ybda b "Bearer".
  if (!authorisation || !authorisation.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Non autorisé, aucun token fourni' });
  }

  // Français : Le token se trouve après "Bearer " (on ignore les espaces superflus).
  // Derja : El token yji mora "Bearer "; nna7iw les espaces elli zayda.
  const token = authorisation.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Non autorisé, aucun token fourni' });
  }

  let decoded;

  try {
    // Français : jwt.verify contrôle la signature et la date d'expiration.
    // Derja : jwt.verify yverifi signature w el expiration mta3 el token.
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    // Exercice 3 : message précis lorsque le token a dépassé sa durée de vie.
    // Derja : Ken el token expira, narja3ou message wadh7a bech el client y3awed yconnecti.
    if (err.name === 'TokenExpiredError') {
      return res
        .status(401)
        .json({ message: 'Votre session a expire, veuillez vous reconnecter' });
    }

    // Français : Signature invalide, token mal formé ou secret incorrect.
    // Derja : Signature ghalta wala token mch valide.
    return res.status(401).json({ message: 'Non autorisé, token invalide' });
  }

  try {
    // Français : On recharge l'utilisateur depuis MongoDB sans jamais récupérer le hash.
    // Derja : N3awdou njibou l'utilisateur mel base bla ma njibou el password.
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ message: 'Non autorisé, utilisateur introuvable' });
    }

    return next();
  } catch (err) {
    // Français : Une panne base de données est une erreur serveur, pas un problème de token.
    // Derja : Ken el base ta3ti erreur, hedha problème serveur mch problème token.
    return res.status(500).json({ message: err.message });
  }
};

// 2. adminOnly : autorise uniquement les utilisateurs ayant le rôle "admin".
// Français : Ce middleware doit toujours être utilisé après protect.
// Derja : El middleware hedha yji dima mora protect, khater yestaamel req.user.
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }

  return res.status(403).json({ message: 'Accès refusé : droits administrateur requis' });
};

module.exports = { protect, adminOnly };
