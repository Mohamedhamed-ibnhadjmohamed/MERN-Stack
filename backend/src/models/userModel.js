// Français : Ce modèle Mongoose décrit et valide les documents de la collection "users".
// Derja : El modèle hedha ywassel les utilisateurs w yverifi les données 9bal ma ydakhlou l MongoDB.

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Le nom est obligatoire'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      // Français : unique crée un index qui bloque les doublons au niveau MongoDB.
      // Derja : unique yemna3 les doublons, 7atta ken zouza requêtes jéw f nefs el wa9t.
      unique: true,
      lowercase: true,
      trim: true,
      // Français : match valide la forme de l'email avant l'écriture en base.
      // Derja : match yverifi format mta3 l'email 9bal ma yetsajjel.
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Format d'email invalide (ex: aya@polytechnique.tn)",
      ],
    },
    password: {
      type: String,
      required: [true, 'Le mot de passe est obligatoire'],
      // Français : La longueur minimale est contrôlée sur le mot de passe en clair dans le contrôleur.
      // Derja : Fel contrôleur nverifiw 6 caractères 9bal el hachage, khater el hash dima 60 caractère.
      minlength: [6, 'Le mot de passe doit comporter au moins 6 caractères'],
      // Français : select:false exclut le hash de toutes les requêtes par défaut.
      // Derja : select:false ykhalli el password ma yjich m3a les requêtes, illa ken n3aytoulou b +password.
      select: false,
    },
    age: {
      type: Number,
      // Français : Contrainte métier : aucun utilisateur de moins de 4 ans.
      // Derja : El 3omr el minimum howa 4 ans, kima el TP.
      min: [4, "L'âge minimum autorisé est de 4 ans"],
    },
    role: {
      type: String,
      // Français : enum limite le rôle aux deux valeurs autorisées par l'application.
      // Derja : El rôle yab9a ghir "user" wala "admin".
      enum: {
        values: ['user', 'admin'],
        message: "{VALUE} n'est pas un rôle autorisé",
      },
      default: 'user',
    },
    bio: {
      type: String,
      // Français : La biographie est optionnelle mais limitée à 200 caractères.
      // Derja : El bio mch obligatoire, ama ma yfoutch 200 caractère.
      maxlength: [200, 'La biographie ne peut pas dépasser 200 caractères'],
    },
    phone: {
      type: String,
      // Français : Regex : exactement 8 chiffres, sans espaces ni indicatif.
      // Derja : El numéro lezm ykoun 8 chiffres bark.
      match: [/^\d{8}$/, 'Numéro de 8 chiffres requis'],
    },
  },
  // Français : timestamps ajoute automatiquement createdAt et updatedAt.
  // Derja : timestamps yzid wa7dou createdAt w updatedAt.
  { timestamps: true },
);

module.exports = mongoose.model('User', userSchema);
