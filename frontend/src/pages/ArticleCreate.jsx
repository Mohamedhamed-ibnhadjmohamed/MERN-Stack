// Français : Formulaire contrôlé pour publier un article via POST puis redirection SPA.
// Derja : Formulaire bech nabaathou article jdid lel API b POST, mba3d nraj3ou lel liste.

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function ArticleCreate() {
  const [titre, setTitre] = useState('');
  const [categorie, setCategorie] = useState('Architecture');
  const [contenu, setContenu] = useState('');
  const [erreur, setErreur] = useState(null);
  const [envoi, setEnvoi] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!titre.trim() || !contenu.trim()) {
      setErreur('Le titre et le contenu sont obligatoires.');
      return;
    }

    try {
      setEnvoi(true);
      setErreur(null);

      // Français : Envoi vers l'API Express. Le backend existant attend title/content/category.
      // Derja : Nab3thou el données lel backend; el serveur yestanna title/content/category.
      await api.post('/articles', {
        title: titre,
        category: categorie,
        content: contenu,
      });

      navigate('/articles');
    } catch (err) {
      const messageApi = err.response?.data?.message || err.response?.data?.error;
      setErreur(
        messageApi ||
          "Impossible de publier l'article (vérifiez le serveur et l'authentification).",
      );
      setEnvoi(false);
    }
  };

  return (
    <div className="page-stack">
      <div className="page-header-row">
        <div>
          <p className="eyebrow">Nouvelle publication</p>
          <h1>Publier un article</h1>
        </div>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        <label className="field">
          <span>Titre</span>
          <input
            type="text"
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            placeholder="Titre de l'article"
          />
        </label>

        <label className="field">
          <span>Catégorie</span>
          <select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
            <option value="Architecture">Architecture</option>
            <option value="Front-End">Front-End</option>
            <option value="Back-End">Back-End</option>
            <option value="Général">Général</option>
          </select>
        </label>

        <label className="field">
          <span>Contenu</span>
          <textarea
            value={contenu}
            onChange={(e) => setContenu(e.target.value)}
            placeholder="Écrivez le contenu de l'article..."
            rows={6}
          />
        </label>

        {erreur && <p className="form-error">{erreur}</p>}

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/articles')}>
            Annuler
          </button>
          <button type="submit" className="btn btn-primary" disabled={envoi}>
            {envoi ? 'Publication...' : 'Publier'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ArticleCreate;
