const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');

const app = require('../server');

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

after(
  () =>
    new Promise((resolve, reject) => {
      server.close((erreur) => (erreur ? reject(erreur) : resolve()));
    }),
);

const requeteJson = async (chemin, options = {}) => {
  const response = await fetch(`${baseUrl}${chemin}`, options);
  const body = await response.json();
  return { response, body };
};

const envoyerJson = (methode, chemin, donnees) =>
  requeteJson(chemin, {
    method: methode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(donnees),
  });

// ---------------------------------------------------------------------------
// Serveur modulaire et routes générales
// ---------------------------------------------------------------------------

test('GET / confirme que le serveur modulaire est opérationnel', async () => {
  const { response, body } = await requeteJson('/');

  assert.equal(response.status, 200);
  assert.deepEqual(body, {
    message: 'API du Blog - Serveur Modulaire Opérationnel (SoC)',
  });
});

test('GET /about renvoie les métadonnées de l’application', async () => {
  const { response, body } = await requeteJson('/about');

  assert.equal(response.status, 200);
  assert.equal(body.name, 'API Blog MERN');
  assert.equal(body.developer, 'Mohamedhamed Ibnhadjmohamed');
  assert.equal(body.institution, 'École Polytechnique de Sousse');
  assert.match(body.version, /^\d+\.\d+\.\d+$/);
});

// ---------------------------------------------------------------------------
// Domaine Users
// ---------------------------------------------------------------------------

test('GET /api/users renvoie les deux utilisateurs avec id, name, email et role', async () => {
  const { response, body } = await requeteJson('/api/users');

  assert.equal(response.status, 200);
  assert.ok(Array.isArray(body));
  assert.equal(body.length, 2);

  for (const user of body) {
    assert.equal(typeof user.id, 'number');
    assert.equal(typeof user.name, 'string');
    assert.match(user.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    assert.match(user.role, /^(admin|user)$/);
  }
});

test('GET /api/users?role=admin filtre les utilisateurs par rôle', async () => {
  const { response, body } = await requeteJson('/api/users?role=admin');

  assert.equal(response.status, 200);
  assert.equal(body.length, 1);
  assert.equal(body[0].name, 'Youssef Ben Ali');
  assert.equal(body[0].role, 'admin');
});

test('GET /api/users?name=Aya conserve le filtre par nom de la séance précédente', async () => {
  const { response, body } = await requeteJson('/api/users?name=Aya');

  assert.equal(response.status, 200);
  assert.equal(body.length, 1);
  assert.match(body[0].name, /Aya/i);
});

test('GET /api/users/1 renvoie l’utilisateur demandé', async () => {
  const { response, body } = await requeteJson('/api/users/1');

  assert.equal(response.status, 200);
  assert.equal(body.id, 1);
  assert.equal(body.name, 'Youssef Ben Ali');
});

test('GET /api/users/999 renvoie 404 si l’utilisateur est absent', async () => {
  const { response, body } = await requeteJson('/api/users/999');

  assert.equal(response.status, 404);
  assert.match(body.error, /Utilisateur 999 introuvable/);
});

test('POST /api/users crée un utilisateur valide avec le statut 201', async () => {
  const { response, body } = await envoyerJson('POST', '/api/users', {
    name: 'Sami Ben Ahmed',
    email: 'sami.benahmed@example.com',
    role: 'user',
  });

  assert.equal(response.status, 201);
  assert.equal(body.message, 'Utilisateur créé');
  assert.equal(body.user.id, 3);
  assert.equal(body.user.name, 'Sami Ben Ahmed');
  assert.equal(body.user.role, 'user');
});

test('POST /api/users refuse un nom vide', async () => {
  const { response, body } = await envoyerJson('POST', '/api/users', {
    name: '   ',
    email: 'test@example.com',
  });

  assert.equal(response.status, 400);
  assert.match(body.error, /nom.*obligatoire/i);
});

test('POST /api/users refuse un email invalide', async () => {
  const { response, body } = await envoyerJson('POST', '/api/users', {
    name: 'Test Utilisateur',
    email: 'email-invalide',
  });

  assert.equal(response.status, 400);
  assert.match(body.error, /email.*invalide/i);
});

test('DELETE /api/users/1 supprime l’utilisateur', async () => {
  const { response, body } = await requeteJson('/api/users/1', { method: 'DELETE' });

  assert.equal(response.status, 200);
  assert.match(body.message, /Utilisateur 1 supprimé avec succès/);
});

test('GET /api/users ne contient plus l’utilisateur supprimé', async () => {
  const { response, body } = await requeteJson('/api/users');

  assert.equal(response.status, 200);
  assert.equal(body.length, 2);
  assert.ok(!body.some((user) => user.id === 1));
});

test('DELETE /api/users/1 renvoie 404 si l’utilisateur n’existe plus', async () => {
  const { response, body } = await requeteJson('/api/users/1', { method: 'DELETE' });

  assert.equal(response.status, 404);
  assert.match(body.error, /Utilisateur 1 introuvable/);
});

// ---------------------------------------------------------------------------
// Domaine Articles
// ---------------------------------------------------------------------------

test('GET /api/articles renvoie les trois articles initiaux', async () => {
  const { response, body } = await requeteJson('/api/articles');

  assert.equal(response.status, 200);
  assert.equal(body.total, 3);
  assert.deepEqual(
    body.articles.map((article) => article.id),
    [1, 2, 3],
  );
});

test('GET /api/articles?author=Aya filtre par auteur', async () => {
  const { response, body } = await requeteJson('/api/articles?author=Aya');

  assert.equal(response.status, 200);
  assert.equal(body.total, 2);
  assert.ok(body.articles.every((article) => article.author === 'Aya'));
});

test('GET /api/articles?author=Omar renvoie une liste vide', async () => {
  const { response, body } = await requeteJson('/api/articles?author=Omar');

  assert.equal(response.status, 200);
  assert.equal(body.total, 0);
  assert.deepEqual(body.articles, []);
});

test('GET /api/articles/2 renvoie l’article demandé', async () => {
  const { response, body } = await requeteJson('/api/articles/2');

  assert.equal(response.status, 200);
  assert.equal(body.id, 2);
  assert.equal(body.author, 'Aya');
});

test('GET /api/articles/99 renvoie 404 si l’article est absent', async () => {
  const { response, body } = await requeteJson('/api/articles/99');

  assert.equal(response.status, 404);
  assert.match(body.error, /Article 99 introuvable/);
});

test('POST /api/articles crée un article avec un identifiant automatique', async () => {
  const { response, body } = await envoyerJson('POST', '/api/articles', {
    title: 'Mon premier article MERN',
    author: 'Youssef',
  });

  assert.equal(response.status, 201);
  assert.equal(body.message, 'Article créé');
  assert.equal(body.article.id, 4);
  assert.equal(body.article.title, 'Mon premier article MERN');
});

test('POST /api/articles refuse un titre ou un auteur manquant', async () => {
  const sansTitre = await envoyerJson('POST', '/api/articles', {
    author: 'Youssef',
  });
  assert.equal(sansTitre.response.status, 400);
  assert.match(sansTitre.body.error, /titre.*auteur/i);

  const sansAuteur = await envoyerJson('POST', '/api/articles', {
    title: 'Article sans auteur',
  });
  assert.equal(sansAuteur.response.status, 400);
  assert.match(sansAuteur.body.error, /titre.*auteur/i);
});

test('PUT /api/articles/2 met à jour le titre de l’article', async () => {
  const { response, body } = await envoyerJson('PUT', '/api/articles/2', {
    title: 'Express et Architecture SoC Maîtrisés',
  });

  assert.equal(response.status, 200);
  assert.equal(body.message, 'Article mis à jour');
  assert.equal(body.article.id, 2);
  assert.equal(body.article.title, 'Express et Architecture SoC Maîtrisés');
  assert.equal(body.article.author, 'Aya');
});

test('GET /api/articles/2 confirme la mise à jour', async () => {
  const { response, body } = await requeteJson('/api/articles/2');

  assert.equal(response.status, 200);
  assert.equal(body.title, 'Express et Architecture SoC Maîtrisés');
});

test('PUT /api/articles/99 renvoie 404 pour un identifiant inexistant', async () => {
  const { response, body } = await envoyerJson('PUT', '/api/articles/99', {
    title: 'Article inexistant',
  });

  assert.equal(response.status, 404);
  assert.match(body.error, /Article 99 introuvable/);
});

test('DELETE /api/articles/1 supprime l’article', async () => {
  const { response, body } = await requeteJson('/api/articles/1', { method: 'DELETE' });

  assert.equal(response.status, 200);
  assert.match(body.message, /Article 1 supprimé avec succès/);
});

test('GET /api/articles ne contient plus l’article supprimé', async () => {
  const { response, body } = await requeteJson('/api/articles');

  assert.equal(response.status, 200);
  assert.equal(body.total, 3);
  assert.ok(!body.articles.some((article) => article.id === 1));
});

test('DELETE /api/articles/1 renvoie 404 si l’article n’existe plus', async () => {
  const { response, body } = await requeteJson('/api/articles/1', { method: 'DELETE' });

  assert.equal(response.status, 404);
  assert.match(body.error, /Impossible de supprimer.*article 1 introuvable/i);
});

// ---------------------------------------------------------------------------
// Routes générales conservées et erreurs globales
// ---------------------------------------------------------------------------

test('POST /contact accepte des données valides et renvoie le message exact', async () => {
  const { response, body } = await envoyerJson('POST', '/contact', {
    email: 'student@example.com',
    message: 'Bonjour, ceci est un test.',
  });

  assert.equal(response.status, 200);
  assert.deepEqual(body, { message: 'Merci, votre message a bien été reçu' });
});

test('POST /contact refuse un email manquant', async () => {
  const { response, body } = await envoyerJson('POST', '/contact', {
    message: 'Bonjour',
  });

  assert.equal(response.status, 400);
  assert.match(body.error, /email.*message/i);
});

test('POST /contact refuse un JSON mal formé', async () => {
  const response = await fetch(`${baseUrl}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{',
  });

  assert.equal(response.status, 400);

  const body = await response.json();
  assert.match(body.error, /JSON valide/i);
});

test('une route inconnue renvoie une 404 JSON', async () => {
  const { response, body } = await requeteJson('/route-inexistante');

  assert.equal(response.status, 404);
  assert.match(body.error, /introuvable/i);
});
