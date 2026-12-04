// Français : Ce contrôleur gère les utilisateurs du blog et utilise les validators réutilisables.
// Derja : Houni ngeriw les utilisateurs, w nestaamlou les validators elli 7atina fihom el vérification.

const { estNonVide, estEmailValide } = require('../utils/validators');

// Français : Deux utilisateurs fictifs, chacun avec un rôle (admin ou user).
// Derja : Zouza utilisateurs fictifs, kol wa7ed 3andou rôle (admin wala user).
let users = [
  {
    id: 1,
    name: 'Youssef Ben Ali',
    email: 'youssef.benali@polytechnique.tn',
    role: 'admin',
  },
  {
    id: 2,
    name: 'Aya Trabelsi',
    email: 'aya.trabelsi@polytechnique.tn',
    role: 'user',
  },
];

// Français : Compteur pour attribuer un identifiant unique au prochain utilisateur.
// Derja : El compteur hedha bech na3tiw id jdid l kol utilisateur nzidouh.
let prochainUserId = 3;

// 1. Récupérer tous les utilisateurs, avec filtre optionnel ?role=...
// Français : On conserve aussi le filtre ?name= de la séance précédente.
// Derja : Nkhelliw zeda filtre ?name= elli m3awna bih 9bal, bech ma nkassrouch el 9dim.
const getAllUsers = (req, res) => {
  const { role, name } = req.query;
  let resultat = users;

  if (role && typeof role === 'string') {
    resultat = resultat.filter(
      (utilisateur) => utilisateur.role.toLowerCase() === role.trim().toLowerCase(),
    );
  }

  if (name && typeof name === 'string') {
    resultat = resultat.filter((utilisateur) =>
      utilisateur.name.toLowerCase().includes(name.trim().toLowerCase()),
    );
  }

  res.status(200).json(resultat);
};

// 2. Récupérer un utilisateur par son identifiant.
// Français : Si aucun utilisateur ne correspond, on renvoie une 404.
// Derja : Ken ma l9inech utilisateur b had l'id, narja3ou 404.
const getUserById = (req, res) => {
  const id = Number(req.params.id);
  const utilisateur = users.find((user) => user.id === id);

  if (!utilisateur) {
    return res.status(404).json({ error: `Utilisateur ${id} introuvable` });
  }

  return res.status(200).json(utilisateur);
};

// 3. Créer un utilisateur avec validation de name et email.
// Français : estNonVide et estEmailValide évitent de dupliquer la validation.
// Derja : Nestaamlou les validators bech ma n3awdouch nkettbou el même code.
const createUser = (req, res) => {
  const { name, email, role } = req.body ?? {};

  if (!estNonVide(name)) {
    return res.status(400).json({ error: 'Le nom est obligatoire et ne peut pas être vide.' });
  }

  if (!estEmailValide(email)) {
    return res
      .status(400)
      .json({ error: "L'email est invalide : il doit contenir '@' et '.'." });
  }

  // Français : Le rôle est optionnel; par défaut, l'utilisateur reçoit le rôle "user".
  // Derja : El rôle mch obligatoire; ken ma jach, n7atouh "user" par défaut.
  const roleFinal = estNonVide(role) ? role.trim() : 'user';
  const nouvelUtilisateur = {
    id: prochainUserId,
    name: name.trim(),
    email: email.trim(),
    role: roleFinal,
  };

  prochainUserId += 1;
  users.push(nouvelUtilisateur);

  return res
    .status(201)
    .json({ message: 'Utilisateur créé', user: nouvelUtilisateur });
};

// 4. Supprimer un utilisateur.
// Français : On vérifie d'abord son existence, puis on filtre le tableau.
// Derja : Nchoufou ken l'utilisateur mawjoud, w ba3d nfiltriw el tableau bech nna7iwah.
const deleteUser = (req, res) => {
  const id = Number(req.params.id);
  const utilisateurExiste = users.some((user) => user.id === id);

  if (!utilisateurExiste) {
    return res.status(404).json({ error: `Utilisateur ${id} introuvable` });
  }

  users = users.filter((user) => user.id !== id);

  return res.status(200).json({ message: `Utilisateur ${id} supprimé avec succès` });
};

// Français : Export CommonJS des quatre fonctions demandées par le TP.
// Derja : Nexportiw el 4 fonctions bech routes/userRoutes.js ynajjem yestaamelhom.
module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  deleteUser,
};
