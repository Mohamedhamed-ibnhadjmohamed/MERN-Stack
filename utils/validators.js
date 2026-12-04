// Français : Fonctions de validation réutilisables par plusieurs contrôleurs.
// Derja : Houni 7atina les fonctions mta3 validation bech nestaamlouhom fi aktar mel contrôleur wa7ed.

/**
 * Vérifie qu'une valeur est une chaîne non vide après suppression des espaces.
 * Français : typeof évite les erreurs si la valeur est un nombre, un objet ou undefined.
 * Derja : Nverifiw elli el valeur string w mch fergha men les espaces.
 */
const estNonVide = (chaine) => typeof chaine === 'string' && chaine.trim().length > 0;

/**
 * Vérifie qu'un email contient au moins un @ et un point, comme demandé dans le TP.
 * Français : Cette validation volontairement simple sera renforcée plus tard.
 * Derja : Validation simple kima el TP; nchoufou ghir ken fih @ w point.
 */
const estEmailValide = (email) =>
  typeof email === 'string' && email.includes('@') && email.includes('.');

module.exports = { estNonVide, estEmailValide };
