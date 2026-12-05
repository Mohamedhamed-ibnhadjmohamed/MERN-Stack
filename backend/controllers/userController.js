// Français : Ce contrôleur gère les utilisateurs, l'authentification JWT et le hachage bcrypt.
// Derja : Houni ngeriw les utilisateurs, el connexion, el token JWT w el hachage mta3 les mots de passe.

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../src/models/userModel');
const Article = require('../src/models/articleModel');
const { estNonVide } = require('../utils/validators');

// Français : Message commun renvoyé lorsqu'un identifiant n'est pas un ObjectId valide.
// Derja : Nefs el message walli narja3ouh ki el id mch ObjectId valide.
const MESSAGE_ID_INVALIDE = 'Identifiant de ressource invalide (format ObjectId attendu)';

// Français : Formatte les erreurs de validation Mongoose en tableau de messages lisibles.
// Derja : Njambou erreurs mta3 validation f tableau bech el client yefhem chnoua ghalet.
const extraireErreursValidation = (err) =>
  Object.values(err.errors).map((erreur) => erreur.message);

// Français : Génère un JWT signé contenant uniquement l'id et le rôle (aucune donnée sensible).
// Derja : Nsna3ou token JWT fih ghir id w rôle; ma n7ottouch fih password wala données secrètes.
const generateToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '1d' });

// Français : Hache le mot de passe avec un sel aléatoire de coût 10.
// Derja : Nhachiw el mot de passe b sel aléatoire; el hash ma ynajjemch yertja3 l mot de passe original.
const hacherMotDePasse = async (motDePasse) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(motDePasse, salt);
};

// Français : Construit une réponse d'authentification sans jamais inclure le mot de passe.
// Derja : Narja3ou ghir les informations l'utilisateur m3a el token, bla password.
const construireReponseAuth = (utilisateur, token) => ({
  _id: utilisateur._id,
  name: utilisateur.name,
  email: utilisateur.email,
  role: utilisateur.role,
  token,
});

// 1. Inscription publique : le rôle est toujours forcé à "user".
// Français : On ignore volontairement un éventuel role:"admin" envoyé par le client.
// Derja : 7atta ken el client yeb3ath role:"admin", nforcew role="user" bech ma ykounch escalation.
const registerUser = async (req, res) => {
  try {
    const { name, email, password, age, bio, phone } = req.body ?? {};

    if (!estNonVide(name) || !estNonVide(email) || !estNonVide(password)) {
      return res.status(400).json({ message: 'Nom, email et mot de passe requis' });
    }

    // Français : On valide la longueur du mot de passe en clair avant de le hacher.
    // Derja : Nverifiw 6 caractères 9bal el hachage, khater el hash dima ykoun 60 caractère.
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: 'Le mot de passe doit comporter au moins 6 caractères' });
    }

    const emailNormalise = email.trim().toLowerCase();
    const emailExiste = await User.findOne({ email: emailNormalise });

    if (emailExiste) {
      return res.status(409).json({ message: 'Cet email est déjà utilisé' });
    }

    const motDePasseHache = await hacherMotDePasse(password);

    const utilisateur = await User.create({
      name,
      email,
      password: motDePasseHache,
      age,
      role: 'user', // Rôle imposé : jamais celui du body.
      bio,
      phone,
    });

    const token = generateToken(utilisateur._id, utilisateur.role);

    return res.status(201).json(construireReponseAuth(utilisateur, token));
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Cet email est déjà utilisé' });
    }

    if (err.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Données invalides',
        errors: extraireErreursValidation(err),
      });
    }

    return res.status(500).json({ message: err.message });
  }
};

// 2. Connexion : recherche par email puis comparaison bcrypt du mot de passe.
// Français : On sélectionne explicitement le hash avec +password, puis on renvoie un JWT.
// Derja : Njibou el hash b +password, nqarnouh b bcrypt.compare, w ken kol chay mriguel narja3ou token.
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body ?? {};

    if (!estNonVide(email) || !estNonVide(password)) {
      return res.status(400).json({ message: 'Email et mot de passe requis' });
    }

    const utilisateur = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select('+password');

    if (!utilisateur) {
      return res.status(401).json({ message: 'Identifiants invalides' });
    }

    // Français : bcrypt.compare ré-hache la tentative avec le sel stocké, en temps constant.
    // Derja : bcrypt.compare y3awed yhachi el mot de passe b nefs el sel w yqaren.
    const motDePasseValide = await bcrypt.compare(password, utilisateur.password);

    if (!motDePasseValide) {
      return res.status(401).json({ message: 'Identifiants invalides' });
    }

    const token = generateToken(utilisateur._id, utilisateur.role);

    return res.status(200).json(construireReponseAuth(utilisateur, token));
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// 3. Profil de l'utilisateur connecté : req.user est déjà injecté par protect.
// Français : Le middleware protect a chargé l'utilisateur sans son mot de passe.
// Derja : protect 9bal ma yjib l'utilisateur bla password, donc houni narja3ouh direct.
const getUserProfile = async (req, res) => {
  try {
    return res.status(200).json(req.user);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// Exercise 1 : mise à jour sécurisée du mot de passe de l'utilisateur connecté.
// Français : On vérifie l'ancien mot de passe avant d'enregistrer le nouveau hash.
// Derja : Nverifiw el mot de passe el 9dim 9bal ma nbedlou b wa7ed jdid.
const updateUserPassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body ?? {};

    if (!estNonVide(oldPassword) || !estNonVide(newPassword)) {
      return res
        .status(400)
        .json({ message: "L'ancien et le nouveau mot de passe sont requis" });
    }

    if (newPassword.length < 6) {
      return res
        .status(400)
        .json({ message: 'Le nouveau mot de passe doit comporter au moins 6 caractères' });
    }

    // Français : req.user ne contient pas le hash; on le recharge explicitement.
    // Derja : req.user mch fih el hash, donc n3awdou njibouh b +password.
    const utilisateur = await User.findById(req.user._id).select('+password');

    if (!utilisateur) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    const ancienValide = await bcrypt.compare(oldPassword, utilisateur.password);

    if (!ancienValide) {
      return res.status(401).json({ message: 'Ancien mot de passe incorrect' });
    }

    utilisateur.password = await hacherMotDePasse(newPassword);
    await utilisateur.save();

    return res.status(200).json({ message: 'Mot de passe mis à jour avec succès' });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }

    return res.status(500).json({ message: err.message });
  }
};

// Exercise 2 : un administrateur peut modifier le rôle d'un utilisateur ciblé.
// Français : Route protégée par protect + adminOnly; le rôle doit être user ou admin.
// Derja : Ghir el admin ynajjem ybaddel el rôle; el rôle lezm ykoun user wala admin.
const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body ?? {};

    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: "Le rôle doit être 'user' ou 'admin'" });
    }

    const utilisateur = await User.findById(req.params.id);

    if (!utilisateur) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    utilisateur.role = role;
    await utilisateur.save();

    return res.status(200).json({
      message: `Rôle de l'utilisateur ${utilisateur._id} mis à jour`,
      user: {
        _id: utilisateur._id,
        name: utilisateur.name,
        email: utilisateur.email,
        role: utilisateur.role,
      },
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: MESSAGE_ID_INVALIDE });
    }

    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }

    return res.status(500).json({ message: err.message });
  }
};

// 4. Récupérer tous les utilisateurs, avec filtres optionnels ?role= et ?name=.
// Français : Route réservée aux admins; le mot de passe est exclu de la réponse.
// Derja : Ghir el admin ynajjem ychouf el liste; el password ma yrajja3ch.
const getUsers = async (req, res) => {
  try {
    const { role, name } = req.query;
    const filtre = {};

    if (role && typeof role === 'string') {
      filtre.role = role.trim().toLowerCase();
    }

    if (name && typeof name === 'string') {
      filtre.name = { $regex: name.trim(), $options: 'i' };
    }

    const utilisateurs = await User.find(filtre).select('-password');
    return res.status(200).json(utilisateurs);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// 5. Récupérer un utilisateur par son identifiant ObjectId.
// Français : L'identifiant mal formé donne une CastError convertie en 400.
// Derja : Ken el id ghalet, Mongoose ya3ti CastError w nbadlouha b 400.
const getUserById = async (req, res) => {
  try {
    const utilisateur = await User.findById(req.params.id).select('-password');

    if (!utilisateur) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    return res.status(200).json(utilisateur);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: MESSAGE_ID_INVALIDE });
    }

    return res.status(500).json({ message: err.message });
  }
};

// 6. Supprimer un utilisateur uniquement s'il n'a publié aucun article.
// Français : La route est admin-only; on protège aussi l'intégrité référentielle.
// Derja : Ghir el admin ynajjem yna7i utilisateur, w ken 3andou articles el suppression memnou3a.
const deleteUser = async (req, res) => {
  try {
    const utilisateur = await User.findById(req.params.id);

    if (!utilisateur) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    const articleExistant = await Article.findOne({ author: utilisateur._id });

    if (articleExistant) {
      return res.status(400).json({
        message: 'Impossible de supprimer un utilisateur ayant des articles publies',
      });
    }

    await utilisateur.deleteOne();

    return res.status(200).json({
      message: `Utilisateur ${req.params.id} supprimé avec succès`,
      id: req.params.id,
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: MESSAGE_ID_INVALIDE });
    }

    return res.status(500).json({ message: err.message });
  }
};

// Français : createUser et getAllUsers restent exportés pour préserver les routes existantes.
// Derja : Nkhelliw createUser w getAllUsers bech les routes mta3 les séances 9dim ma yetkasrouch.
module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserPassword,
  updateUserRole,
  getUsers,
  getUserById,
  deleteUser,
  createUser: registerUser,
  getAllUsers: getUsers,
};
