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

test('GET / renvoie la page d’accueil HTML', async () => {
  const response = await fetch(`${baseUrl}/`);

  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /text\/html/);
  assert.match(await response.text(), /API Blog MERN opérationnelle/);
});

test('GET /about renvoie le nom, l’institution et la version', async () => {
  const response = await fetch(`${baseUrl}/about`);

  assert.equal(response.status, 200);

  const body = await response.json();
  assert.equal(body.name, 'API Blog MERN');
  assert.equal(body.institution, 'École Polytechnique de Sousse');
  assert.match(body.version, /^\d+\.\d+\.\d+$/);
});

test('GET /api/users renvoie une liste d’utilisateurs avec id, name et email', async () => {
  const response = await fetch(`${baseUrl}/api/users`);

  assert.equal(response.status, 200);

  const users = await response.json();
  assert.ok(Array.isArray(users));
  assert.ok(users.length > 0);

  for (const user of users) {
    assert.equal(typeof user.id, 'number');
    assert.equal(typeof user.name, 'string');
    assert.match(user.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  }
});

test('GET /api/articles renvoie les articles existants', async () => {
  const response = await fetch(`${baseUrl}/api/articles`);

  assert.equal(response.status, 200);

  const body = await response.json();
  assert.ok(Array.isArray(body.articles));
  assert.equal(body.total, body.articles.length);
  assert.ok(body.total >= 2);
});

test('POST /api/articles crée un article valide', async () => {
  const response = await fetch(`${baseUrl}/api/articles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Mon premier article MERN',
      author: 'Youssef',
    }),
  });

  assert.equal(response.status, 201);

  const body = await response.json();
  assert.equal(body.message, 'Article créé avec succès !');
  assert.equal(body.article.title, 'Mon premier article MERN');
  assert.equal(body.article.author, 'Youssef');
  assert.equal(typeof body.article.id, 'number');
});

test('POST /api/articles refuse un titre manquant', async () => {
  const response = await fetch(`${baseUrl}/api/articles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ author: 'Youssef' }),
  });

  assert.equal(response.status, 400);

  const body = await response.json();
  assert.match(body.error, /titre/i);
});

test('POST /contact accepte des données valides', async () => {
  const response = await fetch(`${baseUrl}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'student@example.com',
      message: 'Bonjour, ceci est un test.',
    }),
  });

  assert.equal(response.status, 200);

  const body = await response.json();
  assert.equal(body.success, true);
  assert.match(body.message, /reçu avec succès/i);
  assert.equal(body.data.email, 'student@example.com');
});

test('POST /contact refuse un email manquant', async () => {
  const response = await fetch(`${baseUrl}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: 'Bonjour' }),
  });

  assert.equal(response.status, 400);

  const body = await response.json();
  assert.match(body.error, /email.*message/i);
});

test('POST /contact refuse un message vide ou composé d’espaces', async () => {
  const response = await fetch(`${baseUrl}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'student@example.com', message: '   ' }),
  });

  assert.equal(response.status, 400);

  const body = await response.json();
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
  const response = await fetch(`${baseUrl}/route-inexistante`);

  assert.equal(response.status, 404);

  const body = await response.json();
  assert.match(body.error, /introuvable/i);
});
