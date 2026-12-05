// Français : Page 404 affichée dans le layout quand aucune route ne correspond.
// Derja : Page 404 ki el URL ghalta; nwarriwha fi blasset Outlet.

import { useNavigate, Link } from 'react-router-dom';

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found">
      <p className="eyebrow">Erreur 404</p>
      <h1>Page introuvable</h1>
      <p>La route demandée n'existe pas dans cette application.</p>

      <div className="detail-actions">
        {/* Français : Défi 3 - retour à la page précédente via l'historique navigateur. */}
        {/* Derja : Défi 3 - nraj3ou l page elli 9balha b navigate(-1). */}
        <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
          &larr; Retour
        </button>
        <Link to="/" className="btn btn-primary">
          Aller à l'accueil
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
