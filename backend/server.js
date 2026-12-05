// Français : server.js configure Express, charge l'environnement et démarre après la connexion MongoDB.
// Derja : server.js ykoun el chef d'orchestre : dotenv, Express, routes, w ba3d connexion MongoDB 9bal el démarrage.

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');
const mainRoutes = require('./routes/mainRoutes');
const articleRoutes = require('./routes/articleRoutes');
const userRoutes = require('./routes/userRoutes');

// Français : dotenv doit être chargé avant de lire PORT ou MONGODB_URI.
// Derja : dotenv lezm yetcharga 9bal ma na9raw PORT wala MONGODB_URI.
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Français : CORS autorise le frontend Vite (port 5173) à appeler l'API Express.
// Derja : CORS ykhalli React (5173) ykallem el serveur Express bla ma yblockih el navigateur.
app.use(
  cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  }),
);

// Français : Active la lecture du JSON et journalise chaque requête.
// Derja : Nf3lou lecture mta3 JSON w nloggiw kol requête bech n3arfou chnoua yji.
app.use(express.json());
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// Français : Montage des routeurs : chaque préfixe correspond à une ressource.
// Derja : Nmontiw les routeurs : kol préfixe 3andou ressource mte3ou.
app.use('/api/articles', articleRoutes);
app.use('/api/users', userRoutes);
app.use('/', mainRoutes);

// Français : Toute URL inconnue renvoie une réponse JSON 404.
// Derja : Route ma mawjoudach -> réponse JSON 404.
app.use((req, res) => {
  res.status(404).json({ error: 'Route introuvable.' });
});

// Français : Gestion centralisée des erreurs, notamment le JSON mal formé.
// Derja : Houni nemskou les erreurs, surtout ken el JSON mch valide.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'Le corps de la requête doit être un JSON valide.',
    });
  }

  console.error(err);
  return res.status(500).json({ error: 'Erreur interne du serveur.' });
});

// Français : La connexion MongoDB est établie avant d'ouvrir le port HTTP.
// Derja : Naamlou connexion MongoDB 9bal ma nehllou el serveur HTTP.
const demarrerServeur = async () => {
  try {
    await connectDB(process.env.MONGODB_URI);

    app.listen(PORT, () => {
      console.log(`Serveur MERN en écoute sur http://localhost:${PORT}`);
    });
  } catch (err) {
    // Français : Une erreur de connexion est critique : on arrête le processus proprement.
    // Derja : Ken el connexion fails, el serveur ma yemchich; nwa9fou el processus b erreur.
    console.error('Erreur critique de démarrage du serveur :', err.message);
    process.exit(1);
  }
};

// Français : On démarre uniquement si le fichier est exécuté directement (pas lors d'un import).
// Derja : Nbdaw ghir ki nchoufouh yemchi direct; les imports (tests éventuels) ma yconnectiwch.
if (require.main === module) {
  demarrerServeur();
}

// Français : Export de l'application pour préserver la testabilité du serveur.
// Derja : Nexportiw l'application bech ay import yestaamlha bla ma ybda el serveur.
module.exports = app;
