// Français : Page liste des articles chargés depuis l'API Express avec Axios.
// Derja : Page hedhi tjib les articles mel API b Axios w taffichihom.

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const CATEGORIES = ['Tous', 'Architecture', 'Front-End', 'Back-End', 'Général'];

function getCategorie(article) {
  return article.categorie || article.category || 'Général';
}

function getId(article) {
  return article._id || article.id;
}

function getTitre(article) {
  return article.titre || article.title || '(Sans titre)';
}

function getContenu(article) {
  return article.contenu || article.content || '';
}

function ArticleList() {
  // Français : Triptyque d'état asynchrone : données, chargement, erreur.
  // Derja : 3 états mta3 requête : data, loading, w error bech el UI ma tet3attelch.
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categorieActive, setCategorieActive] = useState('Tous');

  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);
        const res = await api.get('/articles');
        setArticles(Array.isArray(res.data) ? res.data : []);
      } catch {
        setError('Impossible de contacter le serveur Express (port 3000).');
      } finally {
        setLoading(false);
      }
    }

    fetchArticles();
  }, []);

  // Français : Filtrage instantané local, sans recharger la page ni refaire la requête.
  // Derja : Filtrage local fel front, bla reload w bla ma n3awdou requête.
  const articlesFiltres =
    categorieActive === 'Tous'
      ? articles
      : articles.filter((article) => getCategorie(article) === categorieActive);

  if (loading) return <p className="status-message">Chargement des articles depuis Express...</p>;
  if (error) return <div className="status-error">Erreur : {error}</div>;

  return (
    <div className="page-stack">
      <div className="page-header-row">
        <div>
          <p className="eyebrow">Catalogue</p>
          <h1>Articles ({articlesFiltres.length})</h1>
        </div>
        <Link to="/nouveau" className="btn btn-primary">
          + Nouvel Article
        </Link>
      </div>

      <div className="filter-row">
        {CATEGORIES.map((categorie) => (
          <button
            key={categorie}
            type="button"
            className={`filter-btn ${categorieActive === categorie ? 'active' : ''}`}
            onClick={() => setCategorieActive(categorie)}
          >
            {categorie}
          </button>
        ))}
      </div>

      {articlesFiltres.length === 0 ? (
        <p className="status-message">Aucun article dans cette catégorie.</p>
      ) : (
        <div className="card-grid">
          {articlesFiltres.map((article) => (
            <article key={getId(article)} className="content-card">
              <span className="category-badge">{getCategorie(article)}</span>
              <h3>{getTitre(article)}</h3>
              <p>{getContenu(article)}</p>
              {article.author?.name && (
                <p className="meta-text">Auteur : {article.author.name}</p>
              )}
              <Link to={`/articles/${getId(article)}`} className="card-link">
                Lire le détail &rarr;
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default ArticleList;
