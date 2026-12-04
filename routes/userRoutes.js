// Français : Le routeur utilisateurs gère l'authentification et les routes protégées.
// Derja : El routeur hedha fih register/login, profil, mot de passe w les routes mta3 l'admin.

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect, adminOnly } = require('../src/middlewares/authMiddleware');

// Routes publiques d'authentification
// Derja : Zouza routes hedhom publics : el utilisateur ynajjem ysajjel w yconnecti.
router.post('/register', userController.registerUser);
router.post('/login', userController.loginUser);

// Routes privées : token JWT obligatoire
// Derja : Hedhom lezm token valide; protect yverifi l'identité 9bal el contrôleur.
router.get('/profile', protect, userController.getUserProfile);
router.put('/update-password', protect, userController.updateUserPassword);

// Route administrative : modifier le rôle d'un utilisateur
// Derja : Ghir admin ynajjem ybaddel rôle; protect + adminOnly.
router.put('/:id/role', protect, adminOnly, userController.updateUserRole);

// Liste des utilisateurs réservée aux administrateurs
// Derja : Ghir admin ynajjem ychouf el liste kamla.
router.get('/', protect, adminOnly, userController.getAllUsers);

// Routes conservées de la Séance 3
// Derja : Nkhelliw POST / (alias inscription) w GET /:id w DELETE /:id bech el 9dim ma yetkasrech.
router.post('/', userController.createUser);
router.get('/:id', userController.getUserById);
router.delete('/:id', protect, adminOnly, userController.deleteUser);

module.exports = router;
