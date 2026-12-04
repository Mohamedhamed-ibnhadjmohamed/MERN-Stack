// Français : server.js est le chef d'orchestre : configuration, middlewares et montage des routeurs.
// Derja : server.js howa el chef d'orchestre : configuration, middlewares w montage mta3 les routeurs.

const express = require('express');
const mainRoutes = require('./routes/mainRoutes');
const articleRoutes = require('./routes/articleRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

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

// Français : Démarrage uniquement lorsque le fichier est exécuté directement.
// Derja : Nbdaw el serveur ghir ki nchoufouh yemchi direct; les tests yestaamlou l'export.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Serveur modulaire en écoute sur http://localhost:${PORT}`);
  });
}

// Français : Export de l'application pour les tests automatisés.
// Derja : Nexportiw l'application bech les tests ynajjemou yestaamlouha.
module.exports = app;
