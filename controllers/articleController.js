// Français : Ce contrôleur gère les articles et leur relation vers les utilisateurs via Mongoose.
// Derja : Houni ngeriw les articles w nrabtouhom b les auteurs; .populate yjib el détails mta3 auteur.

const Article = require('../src/models/articleModel');
const User = require('../src/models/userModel');

// Français : Message commun renvoyé lorsqu'un identifiant n'est pas un ObjectId valide.
// Derja : Nefs el message walli narja3ouh ki el id mch ObjectId valide.
const MESSAGE_ID_INVALIDE = 'Identifiant de ressource invalide (format ObjectId attendu)';

// Français : Formatte les erreurs de validation Mongoose en tableau de messages lisibles.
// Derja : Njambou erreurs mta3 validation f tableau bech el client yefhem chnoua ghalet.
const extraireErreursValidation = (err) =>
  Object.values(err.errors).map((erreur) => erreur.message);

// 1. Récupérer tous les articles avec les informations de leur auteur.
// Français : populate remplace l'ObjectId author par le document User correspondant.
// Derja : populate ybadal l'ObjectId mta3 author b les données mta3 l'utilisateur.
const getAllArticles = async (req, res) => {
  try {
    const articles = await Article.find().populate('author', 'name email');
    return res.status(200).json(articles);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// 2. Créer un article après avoir vérifié que l'auteur existe réellement.
// Français : authorId vient du body; on le contrôle avant toute insertion.
// Derja : authorId yji mel body; nchoufou ken el auteur mawjoud 9bal ma nzidou article.
const createArticle = async (req, res) => {
  try {
    const { title, content, authorId, author } = req.body ?? {};
    // Français : author est accepté en secours pour rester compatible avec le vocabulaire précédent.
    // Derja : N9ablou zeda "author" bech les anciens clients ma yetkasrouch.
    const auteurId = authorId || author;

    if (!title || !content || !auteurId) {
      return res
        .status(400)
        .json({ message: 'title, content et authorId sont obligatoires' });
    }

    // Français : Un article ne doit jamais référencer un utilisateur inexistant.
    // Derja : Ma n7ottouch article b auteur ma mawjoudch.
    const auteur = await User.findById(auteurId);

    if (!auteur) {
      return res
        .status(404)
        .json({ message: 'Auteur non trouvé (identifiant authorId invalide)' });
    }

    const nouvelArticle = await Article.create({ title, content, author: auteurId });

    // Français : On renvoie directement l'article avec son auteur peuplé.
    // Derja : Narja3ou el article m3a les données mta3 auteur mte3ou.
    const articlePeuple = await nouvelArticle.populate('author', 'name email');

    return res.status(201).json(articlePeuple);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: MESSAGE_ID_INVALIDE });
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

// 3. Récupérer un article unique par son identifiant.
// Français : CastError (id mal formé) renvoie 400, absence de document renvoie 404.
// Derja : CastError (id ghalet) tarja3 400, w ken article ma mawjoudch narja3ou 404.
const getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id).populate('author', 'name email');

    if (!article) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }

    return res.status(200).json(article);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: MESSAGE_ID_INVALIDE });
    }

    return res.status(500).json({ message: err.message });
  }
};

// 4. Mettre à jour un article existant.
// Français : new:true renvoie le document modifié; runValidators applique le schéma.
// Derja : new:true yrajja3 el document jdid; runValidators yverifi les contraintes mta3 schéma.
const updateArticle = async (req, res) => {
  try {
    const donnees = { ...(req.body ?? {}) };

    // Français : Si le client envoie authorId, on le convertit vers le champ author du schéma.
    // Derja : Ken el client yeb3ath authorId, nbadlouh l champ author mta3 schéma.
    if (donnees.authorId) {
      donnees.author = donnees.authorId;
      delete donnees.authorId;
    }

    const article = await Article.findByIdAndUpdate(req.params.id, donnees, {
      new: true,
      runValidators: true,
    });

    if (!article) {
      return res.status(404).json({ message: 'Article introuvable pour la mise à jour' });
    }

    const articlePeuple = await article.populate('author', 'name email');

    return res.status(200).json(articlePeuple);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: MESSAGE_ID_INVALIDE });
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

// 5. Supprimer un article par son identifiant.
// Français : findByIdAndDelete renvoie le document supprimé, ou null s'il n'existe pas.
// Derja : findByIdAndDelete yrajja3 el document elli tna7a, wala null ken ma mawjoudch.
const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);

    if (!article) {
      return res.status(404).json({ message: 'Article introuvable pour la suppression' });
    }

    return res.status(200).json({
      message: 'Article supprimé avec succès',
      id: req.params.id,
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: MESSAGE_ID_INVALIDE });
    }

    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllArticles,
  createArticle,
  getArticleById,
  updateArticle,
  deleteArticle,
};
