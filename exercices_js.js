/**
 * TP MERN Stack - JavaScript moderne
 * Semaine 1 : destructuring, spread, filter/map, async/await
 * Semaine 2 : exercices du PDF (produits, find, filter, fonction avec remise)
 *
 * Exécution : node exercices_js.js
 */

console.log('==================================================');
console.log(' EXERCICES JAVASCRIPT - SEMAINES 1 ET 2');
console.log('==================================================\n');

/* -------------------------------------------------------------------------- */
/* A. Déstructuration                                                         */
/* -------------------------------------------------------------------------- */
console.log('--- A. Déstructuration ---');

const utilisateur = {
  id: 1,
  nom: 'Ali Ben Salah',
  role: 'administrateur',
  email: 'ali.ben.salah@polytechnique.tn',
};

// Français : On extrait nom et role, et on renomme role en statut avec une valeur par défaut.
// Derja : Houni nakhdhou nom w role mel objet, w nbadlou role b statut m3a valeur par défaut.
const { nom, role: statut = 'invité' } = utilisateur;

console.log(`Nom : ${nom}`);
console.log(`Statut : ${statut}`);

// Français : Démonstration de la valeur par défaut lorsque la propriété role est absente.
// Derja : Houni nwarrinou el valeur par défaut ki role ma ykounch mawjoud fel objet.
const utilisateurSansRole = { nom: 'Sara Trabelsi' };
const { nom: nomSansRole, role: statutParDefaut = 'invité' } = utilisateurSansRole;

console.log(
  `Nom : ${nomSansRole} | Statut par défaut : ${statutParDefaut} (role absent de l'objet)`,
);
console.log('');

/* -------------------------------------------------------------------------- */
/* B. Spread et immutabilité                                                  */
/* -------------------------------------------------------------------------- */
console.log('--- B. Spread et immutabilité ---');

const technologiesInitiales = ['HTML', 'CSS', 'JavaScript'];

// Français : Le spread crée un nouveau tableau sans modifier le tableau initial.
// Derja : El spread ya3mel tableau jdid, w el tableau el 9dim yebqa kima houwa.
const technologiesEtendues = [...technologiesInitiales, 'React'];

console.log('Tableau initial  :', technologiesInitiales);
console.log('Tableau enrichi  :', technologiesEtendues);
console.log(
  'Le tableau initial est inchangé :',
  technologiesInitiales.length === 3 && !technologiesInitiales.includes('React'),
);
console.log('');

/* -------------------------------------------------------------------------- */
/* C. Méthodes des tableaux : filter() puis map()                             */
/* -------------------------------------------------------------------------- */
console.log('--- C. Méthodes des tableaux ---');

const etudiants = [
  { nom: 'Youssef', note: 16 },
  { nom: 'Aya', note: 18 },
  { nom: 'Karim', note: 11 },
  { nom: 'Inès', note: 15 },
  { nom: 'Mehdi', note: 9 },
];

// Français : filter() garde uniquement les étudiants dont la note est supérieure ou égale à 15.
// Derja : filter() ykhelli ghir les étudiants elli note mte3hom >= 15.
const etudiantsSelectionnes = etudiants.filter((etudiant) => etudiant.note >= 15);

// Français : map() transforme chaque étudiant sélectionné en son nom en majuscules.
// Derja : map() ybadlel kol étudiant b esmou mktoub b lettres kbars.
const nomsEnMajuscules = etudiantsSelectionnes.map((etudiant) => etudiant.nom.toUpperCase());

console.log('Étudiants avec une note >= 15 :', etudiantsSelectionnes);
console.log('Noms en majuscules :', nomsEnMajuscules);
console.log('');

/* -------------------------------------------------------------------------- */
/* Exercice 2 du PDF : les notions JavaScript de la séance                    */
/* -------------------------------------------------------------------------- */
console.log('--- Exercice 2 (PDF) : produits ---');

const produits = [
  { nom: 'Clavier', prix: 45 },
  { nom: 'Écran', prix: 320 },
  { nom: 'Souris', prix: 25 },
];

// 1. Français : Déstructuration du premier produit pour extraire nom et prix.
// Derja : Nakhdhou nom w prix mta3 el premier produit b déstructuration.
const { nom: nomPremierProduit, prix: prixPremierProduit } = produits[0];
console.log(nomPremierProduit, prixPremierProduit);

// 2. Français : find() renvoie le premier produit dont le nom est exactement « Souris ».
// Derja : find() ylawwej 3al produit elli esmou "Souris" w yrajja3 el premier wa7ed.
const souris = produits.find((produit) => produit.nom === 'Souris');
console.log(souris.prix);

// 3. Français : filter() garde uniquement les produits dont le prix est inférieur à 100.
// Derja : filter() ykhelli ghir les produits elli prix mte3hom a9al mel 100.
const produitsAbordables = produits.filter((produit) => produit.prix < 100);
console.log(produitsAbordables);

// 4. Français : fonction fléchée qui applique une remise de 10 % à un prix.
// Derja : Fonction fléchée tekhdhelha prix w trajja3lik el prix m3a remise 10%.
const avecRemise = (prix) => prix - prix * 0.1;
console.log(avecRemise(320));

// Bonus du PDF : map() transforme tous les noms de produits en majuscules.
// Derja : Bonus map() ybadlel kol esm mta3 produit b lettres kbars.
const nomsProduitsEnMajuscules = produits.map((produit) => produit.nom.toUpperCase());
console.log('Bonus map :', nomsProduitsEnMajuscules);
console.log('');

/* -------------------------------------------------------------------------- */
/* D. Asynchronisme : async / await et try / catch                            */
/* -------------------------------------------------------------------------- */
console.log('--- D. Asynchronisme ---');

// Français : Fonction utilitaire qui simule une attente réseau avec une promesse.
// Derja : Houni nsan3ou attente b promesse bech n7akou opération réseau.
const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Français : Simulation d'un appel à une source de données qui peut réussir ou échouer.
// Derja : Houni n7akou appel l source de données elli ynajjem ynajja7 wala yefchel.
const recupererDonneesEtudiant = async (id, doitEchouer = false) => {
  console.log(`⏳ Récupération des données de l'étudiant ${id}...`);
  await attendre(800);

  if (doitEchouer) {
    throw new Error(`Impossible de récupérer les données de l'étudiant ${id}.`);
  }

  return {
    id,
    nom: 'Aya',
    filiere: 'Informatique',
    note: 18,
  };
};

const executerExerciceAsynchronisme = async () => {
  // Français : Cas nominal : await attend le résultat sans bloquer le reste de Node.js.
  // Derja : Cas normal : await yestaana el résultat, w Node.js yebqa yekhdem.
  try {
    const donnees = await recupererDonneesEtudiant(1);
    console.log('✅ Données reçues :', donnees);
  } catch (erreur) {
    console.error('❌ Erreur :', erreur.message);
  }

  // Français : Cas d'erreur volontaire intercepté par try/catch.
  // Derja : Cas mta3 erreur volontaire, w try/catch yemsakha bech el programme ma ytfachech.
  try {
    await recupererDonneesEtudiant(2, true);
  } catch (erreur) {
    console.error('❌ Erreur gérée avec try/catch :', erreur.message);
  }

  console.log('\nFin des exercices JavaScript.');
};

executerExerciceAsynchronisme().catch((erreur) => {
  console.error('Erreur inattendue :', erreur);
  process.exitCode = 1;
});
