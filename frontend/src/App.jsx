// Français : Application racine TechStore avec thème global et conservation de l'atelier S5.
// Derja : App hedha yjam3 TechStore (S6) w el compteur mta3 Séance 5, m3a thème global.

import { useState } from 'react';
import Header from './components/Header';
import Counter from './components/Counter';
import AutoTimer from './components/AutoTimer';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import NotificationToast from './components/NotificationToast';
import { useTheme } from './context/ThemeContext';

function App() {
  const { theme } = useTheme();
  const [showTimer, setShowTimer] = useState(true);

  return (
    <div className={`app-wrapper ${theme}`}>
      <Navbar />

      <main className="main-content">
        {/* Volet Séance 6 : catalogue et panier connectés à Redux. */}
        {/* Volet Séance 6 : catalogue w panier yekhdmou b Redux. */}
        <section className="store-section">
          <div className="section-heading">
            <h1>Nos produits</h1>
            <p>Ajoutez des articles et observez le panier réagir en temps réel.</p>
          </div>

          <div className="store-layout">
            <ProductList />
            <Cart />
          </div>
        </section>

        {/* Volet Séance 5 conservé : compteur, hooks locaux et chronomètre. */}
        {/* Volet Séance 5 mazel mawjoud : compteur, hooks locaux w chronomètre. */}
        <section className="previous-session">
          <h2 className="section-title">Rappel Séance 5 – Hooks locaux</h2>

          <Header
            titre="Mon Super Compteur React"
            sousTitre="Maîtrise des Hooks fondamentaux useState et useEffect"
          />

          <Counter />

          <div className="timer-section">
            <button
              type="button"
              className="btn btn-reset"
              onClick={() => setShowTimer((prev) => !prev)}
            >
              {showTimer ? 'Masquer le Chronomètre' : 'Afficher le Chronomètre'}
            </button>

            {showTimer && <AutoTimer />}
          </div>
        </section>
      </main>

      <NotificationToast />
    </div>
  );
}

export default App;
