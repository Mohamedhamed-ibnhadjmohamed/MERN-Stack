// Français : Ce contrôleur gère les utilisateurs dans MongoDB via le modèle Mongoose.
// Derja : Houni ngeriw les utilisateurs, w kol 3amaliya t3addi l MongoDB b les méthodes mta3 Mongoose.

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

// 1. Récupérer tous les utilisateurs, avec filtres optionnels ?role= et ?name=.
// Français : On conserve les filtres de la séance précédente, mais exécutés côté MongoDB.
// Derja : Nkhelliw les filtres ?role= w ?name= kima 9bal, ama dorka MongoDB elli yfiltri.
const getUsers = async (req, res) => {
  try {
    const { role, name } = req.query;
    const filtre = {};

    if (role && typeof role === 'string') {
      filtre.role = role.trim().toLowerCase();
    }

    if (name && typeof name === 'string') {
      // Français : $regex + $options rend la recherche sur le nom insensible à la casse.
      // Derja : $regex m3a $options ykhelli recherche mta3 el nom ma tfarraqch bin majuscule w minuscule.
      filtre.name = { $regex: name.trim(), $options: 'i' };
    }

    const utilisateurs = await User.find(filtre);
    return res.status(200).json(utilisateurs);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// 2. Récupérer un utilisateur par son identifiant ObjectId.
// Français : Un identifiant mal formé déclenche une CastError, convertie en 400.
// Derja : Ken el id mch valide, Mongoose ya3ti CastError w nbadlouha b 400.
const getUserById = async (req, res) => {
  try {
    const utilisateur = await User.findById(req.params.id);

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

// 3. Créer un utilisateur : validation, contrôle du doublon d'email puis insertion.
// Français : Les erreurs de validation Mongoose et le code 11000 sont gérés explicitement.
// Derja : Nverifiw les données, nchoufou email mch mazel mawjoud, w ken fama doublon narja3ou 409.
const createUser = async (req, res) => {
  try {
    const { name, email, age, role, bio, phone } = req.body ?? {};

    if (!estNonVide(name) || !estNonVide(email)) {
      return res.status(400).json({ message: "Le nom et l'email sont requis" });
    }

    // Français : Vérification préalable du doublon pour renvoyer un 409 lisible.
    // Derja : Nchoufou email 9bal ma nzidou, bech narja3ou 409 b message wadh7a.
    const emailNormalise = email.trim().toLowerCase();
    const emailExiste = await User.findOne({ email: emailNormalise });

    if (emailExiste) {
      return res.status(409).json({ message: 'Cet email est déjà utilisé' });
    }

    const utilisateur = await User.create({ name, email, age, role, bio, phone });

    return res.status(201).json(utilisateur);
  } catch (err) {
    // Français : Code 11000 = index unique violé (course entre deux requêtes simultanées).
    // Derja : Code 11000 y3ni email mawjoud déjà, 7atta ken zouza requêtes jéw f nefs el wa9t.
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Cet email est déjà utilisé' });
    }

    // Français : ValidationError regroupe les contraintes du schéma (regex, min, enum, maxlength...).
    // Derja : ValidationError fiha les erreurs mta3 schéma (email, age, rôle, bio...).
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Données invalides',
        errors: extraireErreursValidation(err),
      });
    }

    return res.status(500).json({ message: err.message });
  }
};

// 4. Supprimer un utilisateur uniquement s'il n'a publié aucun article.
// Français : On protège l'intégrité référentielle en vérifiant Article.findOne({ author }).
// Derja : 9bal ma nna7iw utilisateur, nchoufou ken 3andou articles; ken 3andou, ma nna7iwouch.
const deleteUser = async (req, res) => {
  try {
    const utilisateur = await User.findById(req.params.id);

    if (!utilisateur) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    // Français : Un article dépendant de cet auteur bloque la suppression.
    // Derja : Ken fama article mta3 el auteur hedha, el suppression memnou3a.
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

// Français : getAllUsers reste exporté pour ne pas casser le routeur existant.
// Derja : Nexportiw getAllUsers zeda bech el routeur el 9dim yebqa yekhdem.
module.exports = {
  createUser,
  getUsers,
  getUserById,
  deleteUser,
  getAllUsers: getUsers,
};
