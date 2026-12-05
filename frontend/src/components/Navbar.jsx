// Français : Barre de navigation SPA avec NavLink, thème global et badge panier Redux.
// Derja : Navbar tsta3mel NavLink bech tetbaddel el page bla reload, w taffichi thème w panier.

import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useTheme } from '../context/ThemeContext';

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const totalCount = useSelector((state) => state.cart.totalCount);

  const navClassName = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <header className="navbar">
      <div className="nav-brand">
        <h2>
          TechStore <span className="badge-mern">MERN S7</span>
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
      </div>
    </header>
  );
}

export default Navbar;
