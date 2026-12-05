// Français : Page d'accueil SPA qui conserve les ateliers des séances précédentes.
// Derja : Page Accueil tjam3 el contenu jdid w tzid tkhalli les ateliers mta3 séances li fatou.

import { useState } from 'react';
import Header from '../components/Header';
import Counter from '../components/Counter';
import AutoTimer from '../components/AutoTimer';
import ProductList from '../components/ProductList';
import Cart from '../components/Cart';

function Accueil() {
  const [showTimer, setShowTimer] = useState(true);

  return (
    <div className="page-stack">
      <section className="hero-card">
        <p className="eyebrow">Séance 9 — IA Gemini / BFF sécurisé / Déploiement Cloud</p>
        <h1>Polytech Portal</h1>
        <p>
          Application SPA connectée à l'API Express. Connectez-vous pour publier, générez un brouillon
          avec Gemini côté serveur, puis consultez une synthèse JSON des articles.
        </p>
      </section>

      {/* Volet Séance 6 conservé : store Redux + thème global. */}
      {/* Volet Séance 6 mazel mawjoud : store Redux w thème global. */}
      <section className="store-section">
        <div className="section-heading">
          <h2>Nos produits</h2>
          <p>Ajoutez des articles au panier et observez le store Redux réagir en temps réel.</p>
        </div>

        <div className="store-layout">
          <ProductList />
          <Cart />
        </div>
      </section>

      {/* Volet Séance 5 conservé : compteur et chronomètre. */}
      {/* Volet Séance 5 mazel mawjoud : compteur w chronomètre. */}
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
    </div>
  );
}

export default Accueil;
