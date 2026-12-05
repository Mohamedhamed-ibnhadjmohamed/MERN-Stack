// Français : Barre de navigation SPA avec liens, auth Redux, thème global et badge panier.
// Derja : Navbar taffichi liens, état login/logout mel Redux, thème w panier.

import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useTheme } from '../context/ThemeContext';
import { logout } from '../redux/authSlice';

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const totalCount = useSelector((state) => state.cart.totalCount);
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const navClassName = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  const handleLogout = () => {
    // Français : Déconnexion côté client puis redirection vers login.
    // Derja : Logout yma7i session mel Redux/localStorage w yhez lel login.
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="nav-brand">
        <h2>
          TechStore <span className="badge-mern">MERN S9</span>
        </h2>
      </div>

      <nav className="nav-links" aria-label="Navigation principale">
        {/* Français : "end" évite que Accueil reste actif sur les autres routes. */}
        {/* Derja : "end" bech Accueil ma yeb9ach active ki nemchiw l page okhra. */}
        <NavLink to="/" end className={navClassName}>
          Accueil
        </NavLink>
        <NavLink to="/articles" className={navClassName}>
          Articles (API)
        </NavLink>
        <NavLink to="/nouveau" className={navClassName}>
          + Publier
        </NavLink>
      </nav>

      <div className="nav-actions">
        <button type="button" className="btn-theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? 'Mode Sombre' : 'Mode Clair'}
        </button>

        <div className="cart-badge" aria-label={`${totalCount} article(s) dans le panier`}>
          <span className="cart-badge-label">Panier</span>
          <span className="badge-count">{totalCount}</span>
        </div>

        {user ? (
          <button type="button" className="btn btn-secondary btn-logout" onClick={handleLogout}>
            Déconnexion ({user.name})
          </button>
        ) : (
          <NavLink to="/login" className="nav-link nav-link-login">
            Connexion
          </NavLink>
        )}
      </div>
    </header>
  );
}

export default Navbar;
