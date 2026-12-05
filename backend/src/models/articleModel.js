// Français : Ce modèle Mongoose décrit les articles et leur relation vers un utilisateur.
// Derja : El modèle hedha ywassel les articles w yrabt kol article b auteur mte3ou.

const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Le titre est obligatoire'],
      trim: true,
    },
    content: {
      type: String,
      required: [true, 'Le contenu est obligatoire'],
    },
    category: {
      // Français : Catégorie optionnelle pour le filtrage côté frontend (Séance 7).
      // Derja : Catégorie optionnelle bech nfiltriw les articles fel frontend (Séance 7).
      type: String,
      trim: true,
      default: 'Général',
    },
    author: {
      // Français : On stocke uniquement l'ObjectId de l'auteur (relation 1:N par référence).
      // Derja : Nkhalliw ghir l'id mta3 auteur; .populate yjib el détails mel collection users.
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, "L'auteur (authorId) est obligatoire"],
    },
  },
  // Français : Traçabilité automatique de la création et de la mise à jour.
  // Derja : timestamps y7ott wa7dou les dates mta3 création w mise à jour.
  { timestamps: true },
);

module.exports = mongoose.model('Article', articleSchema);
