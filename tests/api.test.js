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

test('GET / renvoie la page d’accueil HTML', async () => {
  const response = await fetch(`${baseUrl}/`);

  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /text\/html/);
  assert.match(await response.text(), /API Blog MERN opérationnelle/);
});

test('GET /about renvoie le nom, le développeur, l’institution et la version', async () => {
  const { response, body } = await requeteJson('/about');

  assert.equal(response.status, 200);
  assert.equal(body.name, 'API Blog MERN');
  assert.equal(body.developer, 'Mohamedhamed Ibnhadjmohamed');
  assert.equal(body.institution, 'École Polytechnique de Sousse');
  assert.match(body.version, /^\d+\.\d+\.\d+$/);
});

test('GET /api/users renvoie les trois utilisateurs avec id, name et email', async () => {
  const { response, body } = await requeteJson('/api/users');

  assert.equal(response.status, 200);
  assert.ok(Array.isArray(body));
  assert.equal(body.length, 3);

  for (const user of body) {
    assert.equal(typeof user.id, 'number');
    assert.equal(typeof user.name, 'string');
    assert.match(user.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  }
});

test('GET /api/users?name=Aya filtre les utilisateurs par nom', async () => {
  const { response, body } = await requeteJson('/api/users?name=Aya');

  assert.equal(response.status, 200);
  assert.ok(Array.isArray(body));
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
  const { response, body } = await requeteJson('/api/articles', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Mon premier article MERN',
      author: 'Youssef',
    }),
  });

  assert.equal(response.status, 201);
  assert.equal(body.message, 'Article créé');
  assert.equal(body.article.id, 4);
  assert.equal(body.article.title, 'Mon premier article MERN');
  assert.equal(body.article.author, 'Youssef');
});

test('GET /api/articles affiche l’article créé', async () => {
  const { response, body } = await requeteJson('/api/articles');

  assert.equal(response.status, 200);
  assert.equal(body.total, 4);
  assert.ok(body.articles.some((article) => article.id === 4));
});

test('POST /api/articles refuse un titre ou un auteur manquant', async () => {
  const sansTitre = await requeteJson('/api/articles', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ author: 'Youssef' }),
  });

  assert.equal(sansTitre.response.status, 400);
  assert.match(sansTitre.body.error, /titre.*auteur/i);

  const sansAuteur = await requeteJson('/api/articles', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Article sans auteur' }),
  });

  assert.equal(sansAuteur.response.status, 400);
  assert.match(sansAuteur.body.error, /titre.*auteur/i);
});

test('POST /contact accepte des données valides et renvoie le message exact', async () => {
  const { response, body } = await requeteJson('/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'student@example.com',
      message: 'Bonjour, ceci est un test.',
    }),
  });

  assert.equal(response.status, 200);
  assert.deepEqual(body, { message: 'Merci, votre message a bien été reçu' });
});

test('POST /contact refuse un email manquant', async () => {
  const { response, body } = await requeteJson('/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: 'Bonjour' }),
  });

  assert.equal(response.status, 400);
  assert.match(body.error, /email.*message/i);
});

test('POST /contact refuse un message vide ou composé d’espaces', async () => {
  const { response, body } = await requeteJson('/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'student@example.com', message: '   ' }),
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
