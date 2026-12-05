// Français : Garde de route qui bloque l'accès si l'utilisateur n'est pas connecté.
// Derja : Composant hedha y7mi el route; ken ma famach user fel Redux, yhez lel login.

import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

function ProtectedRoute({ children }) {
  const user = useSelector((state) => state.auth.user);

  // Français : Si pas de session, on redirige vers /login sans garder la page privée dans l'historique.
  // Derja : Ken user null, nraja3ouh lel /login w replace bech l'historique yeb9a ndhif.
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
