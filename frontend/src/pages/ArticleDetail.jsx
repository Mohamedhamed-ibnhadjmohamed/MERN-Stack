// Français : Page détail d'un article + synthèse Gemini (JSON structuré).
// Derja : Page détail taffichi article w tnajjem tkharej résumé Gemini (3 points).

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
  const [synthese, setSynthese] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [erreurIA, setErreurIA] = useState(null);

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

  const handleResumer = async () => {
    if (!article) return;

    try {
      setErreurIA(null);
      setLoadingAI(true);

      const titreArticle = article.titre || article.title || 'Article MERN';
      const contenuArticle = article.contenu || article.content || '';
      const res = await api.post('/ai/summarize', { titre: titreArticle, contenu: contenuArticle });
      setSynthese(res.data);
    } catch (err) {
      setErreurIA(err.response?.data?.message || 'Erreur lors de la synthèse Gemini.');
    } finally {
      setLoadingAI(false);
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
          {article.createdAt ? ` - ${new Date(article.createdAt).toLocaleDateString('fr-FR')}` : ''}
        </p>
      )}
      <p className="detail-content">{contenu}</p>

      <div className="detail-actions">
        <Link to="/articles" className="card-link">
          &larr; Retour à la liste
        </Link>

        <button type="button" className="btn btn-ai" onClick={handleResumer} disabled={loadingAI}>
          {loadingAI ? 'Analyse en cours...' : 'Résumer en 3 points clés'}
        </button>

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

      {erreurIA && <p className="form-error">{erreurIA}</p>}

      {synthese && (
        <section className="ai-summary-card">
          <div className="ai-summary-header">
            <h2>Synthèse Express (Gemini)</h2>
            {typeof synthese.tempsLecture === 'number' && (
              <span className="category-badge">{synthese.tempsLecture} min</span>
            )}
          </div>
          <ul className="ai-summary-list">
            {(synthese.points || []).map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

export default ArticleDetail;
