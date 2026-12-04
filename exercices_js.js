/**
 * TP Semaine 1 - JavaScript Moderne (ES6+)
 * Exécution : node exercices_js.js
 */

console.log('==================================================');
console.log(' EXERCICES JAVASCRIPT MODERNE (ES6+) - SEMAINE 1');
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

// Extraction de nom et role, renommage de role en statut
const { nom, role: statut = 'invité' } = utilisateur;

console.log(`Nom : ${nom}`);
console.log(`Statut : ${statut}`);

// Démonstration de la valeur par défaut lorsque role est absent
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

// Sélection des étudiants ayant une note supérieure ou égale à 15
const etudiantsSelectionnes = etudiants.filter((etudiant) => etudiant.note >= 15);

// Affichage des noms en majuscules
const nomsEnMajuscules = etudiantsSelectionnes.map((etudiant) => etudiant.nom.toUpperCase());

console.log('Étudiants avec une note >= 15 :', etudiantsSelectionnes);
console.log('Noms en majuscules :', nomsEnMajuscules);
console.log('');

/* -------------------------------------------------------------------------- */
/* D. Asynchronisme : async / await et try / catch                            */
/* -------------------------------------------------------------------------- */
console.log('--- D. Asynchronisme ---');

// Fonction utilitaire qui simule une attente réseau
const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Simulation d'un appel à une source de données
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
  // Cas nominal
  try {
    const donnees = await recupererDonneesEtudiant(1);
    console.log('✅ Données reçues :', donnees);
  } catch (erreur) {
    console.error('❌ Erreur :', erreur.message);
  }

  // Cas d'erreur volontaire, intercepté par try / catch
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
