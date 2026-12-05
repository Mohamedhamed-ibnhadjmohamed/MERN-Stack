// Français : Ce module centralise l'ouverture de la connexion asynchrone vers MongoDB Atlas.
// Derja : Houni naamlou connexion bin serveur w MongoDB; kol el connexion t3addi men houni.

const mongoose = require('mongoose');

/**
 * Ouvre la connexion Mongoose vers l'URI MongoDB fournie.
 * Français : La fonction est async car mongoose.connect renvoie une Promesse.
 * Derja : El fonction async khater mongoose.connect yrajja3 Promesse, donc nestawnaha b await.
 */
async function connectDB(uri) {
  // Français : On vérifie l'URI avant toute connexion pour produire un message clair.
  // Derja : Ken el URI mch mawjouda fel .env, ntal3ou erreur wadh7a 9bal ma n7awlou.
  if (!uri) {
    throw new Error("L'URI MongoDB est manquant dans les variables d'environnement (.env)");
  }

  // Français : autoIndex génère les index (dont unique) utile en développement.
  // Derja : autoIndex yasna3 les index (kima unique) w hedha mriguel fel développement.
  await mongoose.connect(uri, { autoIndex: true });

  console.log('Connexion à MongoDB Atlas réussie avec succès !');
}

module.exports = connectDB;
