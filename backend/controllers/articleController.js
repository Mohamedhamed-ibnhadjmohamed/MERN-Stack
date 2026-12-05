// Français : Ce contrôleur gère les articles et applique les règles de propriété et de rôle.
// Derja : Houni ngeriw les articles; l'auteur yji mel token, w ghir l'auteur wala admin ynajjem ybaddel.

const Article = require('../src/models/articleModel');

// Français : Message commun renvoyé lorsqu'un identifiant n'est pas un ObjectId valide.
// Derja : Nefs el message walli narja3ouh ki el id mch ObjectId valide.
const MESSAGE_ID_INVALIDE = 'Identifiant de ressource invalide (format ObjectId attendu)';

// Français : Formatte les erreurs de validation Mongoose en tableau de messages lisibles.
// Derja : Njambou erreurs mta3 validation f tableau bech el client yefhem chnoua ghalet.
const extraireErreursValidation = (err) =>
  Object.values(err.errors).map((erreur) => erreur.message);

// Français : Vérifie si l'utilisateur connecté est l'auteur ou un administrateur.
// Derja : Nchoufou ken el utilisateur connecté howa l'auteur wala admin.
const peutModifierArticle = (article, utilisateur) =>
  Boolean(article.author) &&
  (article.author.toString() === utilisateur._id.toString() || utilisateur.role === 'admin');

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

// Exercice 2 : articles personnels de l'utilisateur connecté.
// Français : Le filtre utilise req.user._id injecté par le middleware protect.
// Derja : Nfiltriw b req.user._id elli jé mel token, mch mel body mta3 el client.
const getMyArticles = async (req, res) => {
  try {
    const articles = await Article.find({ author: req.user._id }).populate(
      'author',
      'name email',
    );

    return res.status(200).json(articles);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// 2. Créer un article : l'auteur est imposé par le token, jamais par le client.
// Français : authorId du body est totalement ignoré pour empêcher l'usurpation d'identité.
// Derja : Ma n3ammrouch author mel body; nakhdhouh mel token bech 7atta 7add ma yant7el 3la wa7ed akhor.
const createArticle = async (req, res) => {
  try {
    const { title, content, category } = req.body ?? {};

    if (!title || !content) {
      return res.status(400).json({ message: 'Titre et contenu obligatoires' });
    }

    const nouvelArticle = await Article.create({
      title,
      content,
      ...(category ? { category } : {}),
      author: req.user._id,
    });

    const articlePeuple = await nouvelArticle.populate('author', 'name email');

    return res.status(201).json(articlePeuple);
  } catch (err) {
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

// 4. Mettre à jour un article : seul l'auteur ou un admin peut le faire.
// Français : On ignore author dans le body; seuls title et content sont modifiables.
// Derja : Nbadlou ghir title w content; l'auteur ma yetbaddelch men houni.
const updateArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }

    if (!peutModifierArticle(article, req.user)) {
      return res.status(403).json({
        message: "Action interdite : vous n'etes pas l'auteur de cet article",
      });
    }

    const { title, content, category } = req.body ?? {};
    if (title !== undefined) article.title = title;
    if (content !== undefined) article.content = content;
    if (category !== undefined) article.category = category;

    const articleMisAJour = await article.save();
    const articlePeuple = await articleMisAJour.populate('author', 'name email');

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

// 5. Supprimer un article : seul l'auteur ou un admin peut le faire.
// Français : On vérifie la propriété avant toute suppression définitive.
// Derja : Nverifiw l'auteur 9bal ma nna7iw el article bech 7atta 7add ma yna7i article mch mte3ou.
const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }

    if (!peutModifierArticle(article, req.user)) {
      return res.status(403).json({
        message: "Action interdite : vous n'etes pas l'auteur de cet article",
      });
    }

    await article.deleteOne();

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
  getMyArticles,
  createArticle,
  getArticleById,
  updateArticle,
  deleteArticle,
};
