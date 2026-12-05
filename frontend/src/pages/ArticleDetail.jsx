// Français : Page détail d'un article, chargée via useParams + Axios.
// Derja : Page détail tjib article wa7ed selon id fel URL.

import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [suppression, setSuppression] = useState(false);

  useEffect(() => {
    async function fetchOne() {
      try {
        setLoading(true);
        const res = await api.get(`/articles/${id}`);
        setArticle(res.data);
      } catch {
        setError("Impossible de charger cet article.");
      } finally {
        setLoading(false);
      }
    }

    fetchOne();
  }, [id]);

  // Français : Défi 1 - suppression puis redirection SPA vers la liste.
  // Derja : Défi 1 - nfaskhou l'article b DELETE w nraj3ou l'utilisateur lel liste.
  const handleDelete = async () => {
    try {
      setSuppression(true);
      await api.delete(`/articles/${id}`);
      navigate('/articles');
    } catch {
      setError("La suppression a échoué (vérifiez que vous êtes connecté et autorisé).");
      setSuppression(false);
    }
  };

  if (loading) return <p className="status-message">Chargement...</p>;
  if (error) return <div className="status-error">Erreur : {error}</div>;
  if (!article) return <p className="status-message">Article introuvable.</p>;

  const titre = article.titre || article.title || '(Sans titre)';
  const contenu = article.contenu || article.content || '';
  const categorie = article.categorie || article.category || 'Général';

  return (
    <article className="detail-card">
      <span className="category-badge">{categorie}</span>
      <h1>{titre}</h1>
      {article.author?.name && (
        <p className="meta-text">
          Par {article.author.name}
          {article.createdAt ? ` — ${new Date(article.createdAt).toLocaleDateString('fr-FR')}` : ''}
        </p>
      )}
      <p className="detail-content">{contenu}</p>

      <div className="detail-actions">
        <Link to="/articles" className="card-link">
          &larr; Retour à la liste
        </Link>

        {/* Français : Défi 1 - bouton suppression visible seulement pour un utilisateur connecté. */}
        {/* Derja : bouton suppression yban ken el user connecter bark. */}
        {user && (
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleDelete}
            disabled={suppression}
          >
            {suppression ? 'Suppression...' : 'Supprimer'}
          </button>
        )}
      </div>
    </article>
  );
}

export default ArticleDetail;
