// Français : Barre de navigation connectée au thème (useContext) et au panier Redux.
// Derja : Navbar t9ra thème mel contexte w badge mta3 panier mel store Redux.

import { useSelector } from 'react-redux';
import { useTheme } from '../context/ThemeContext';

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const totalCount = useSelector((state) => state.cart.totalCount);

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h2>
          TechStore <span className="badge-mern">MERN S6</span>
        </h2>
      </div>

      <div className="nav-actions">
        <button type="button" className="btn-theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? 'Mode Sombre' : 'Mode Clair'}
        </button>

        <div className="cart-badge" aria-label={`${totalCount} article(s) dans le panier`}>
          <span className="cart-badge-label">Panier</span>
          <span className="badge-count">{totalCount}</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
