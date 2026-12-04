// Français : Ce contrôleur contient les données et toute la logique métier des articles.
// Derja : Houni 7atina el données w el logique mta3 les articles, bech server.js yebqa ghir configuration.

let articles = [
  { id: 1, title: 'Bienvenue sur le blog', author: 'Admin' },
  { id: 2, title: 'Mon premier serveur Express', author: 'Aya' },
  { id: 3, title: 'Tester une API avec Postman', author: 'Aya' },
];

// Français : Compteur utilisé pour attribuer un identifiant unique au prochain article.
// Derja : El compteur hedha bech na3tiw id jdid l kol article nzidouh.
let prochainId = 4;

// 1. Récupérer tous les articles, avec filtre optionnel ?author=...
// Français : Le filtre est insensible à la casse pour faciliter les tests.
// Derja : Nfiltriv b sans majuscules/minuscules bech el recherche tkoun sahela.
const getAllArticles = (req, res) => {
  const { author } = req.query;
  let resultat = articles;

  if (author && typeof author === 'string') {
    resultat = articles.filter(
      (article) => article.author.toLowerCase() === author.trim().toLowerCase(),
    );
  }

  res.status(200).json({ total: resultat.length, articles: resultat });
};

// 2. Récupérer un article par son identifiant unique.
// Français : L'id arrive en texte dans l'URL, on le convertit avec Number().
// Derja : El id yji texte mel URL, donc nconvertiwah b Number() 9bal ma nqarnouh.
const getArticleById = (req, res) => {
  const id = Number(req.params.id);
  const article = articles.find((element) => element.id === id);

  if (!article) {
    return res.status(404).json({ error: `Article ${id} introuvable` });
  }

  return res.status(200).json(article);
};

// 3. Créer un nouvel article.
// Français : title et author sont obligatoires; l'id est attribué automatiquement.
// Derja : Le titre w l'auteur zouz obligatoires, w l'id yji automatique.
const createArticle = (req, res) => {
  const { title, author } = req.body ?? {};

  if (!title || !author) {
    return res.status(400).json({ error: "Le titre et l'auteur sont obligatoires" });
  }

  const nouvelArticle = { id: prochainId, title, author };
  prochainId += 1;
  articles.push(nouvelArticle);

  return res.status(201).json({ message: 'Article créé', article: nouvelArticle });
};

// 4. Mettre à jour un article existant avec PUT.
// Français : findIndex renvoie l'indice de l'article, ou -1 s'il est absent.
// Derja : findIndex yrajja3 el position mta3 l'article, wala -1 ken ma l9ahch.
const updateArticle = (req, res) => {
  const id = Number(req.params.id);
  const { title, author } = req.body ?? {};
  const index = articles.findIndex((article) => article.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Article ${id} introuvable` });
  }

  // Français : Mise à jour partielle ou totale selon les champs envoyés.
  // Derja : Nbadlou ghir les champs elli jéw fel body.
  if (title) articles[index].title = title;
  if (author) articles[index].author = author;

  return res.status(200).json({ message: 'Article mis à jour', article: articles[index] });
};

// 5. Supprimer un article avec DELETE.
// Français : some vérifie l'existence, puis filter crée un nouveau tableau sans l'article.
// Derja : some ychouf ken l'article mawjoud, w filter yrajja3 tableau jdid bla bih.
const deleteArticle = (req, res) => {
  const id = Number(req.params.id);
  const articleExiste = articles.some((article) => article.id === id);

  if (!articleExiste) {
    return res
      .status(404)
      .json({ error: `Impossible de supprimer : article ${id} introuvable` });
  }

  articles = articles.filter((article) => article.id !== id);

  return res.status(200).json({ message: `Article ${id} supprimé avec succès` });
};

// Français : On exporte les cinq fonctions pour que le routeur puisse les utiliser.
// Derja : Nexportiw el 5 fonctions bech el routeur ynajjem y3ayetlhom.
module.exports = {
  getAllArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle,
};
