// Français : Le routeur utilisateurs relie les URL /api/users aux fonctions du contrôleur.
// Derja : El routeur mta3 les utilisateurs yrabt les URL /api/users b les fonctions mta3 userController.

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// GET /api/users
router.get('/', userController.getAllUsers);

// GET /api/users/:id
router.get('/:id', userController.getUserById);

// POST /api/users
router.post('/', userController.createUser);

// DELETE /api/users/:id
router.delete('/:id', userController.deleteUser);

module.exports = router;
