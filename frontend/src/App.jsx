// Français : Composant racine qui assemble le Header, le Counter et l'AutoTimer.
// Derja : App hedha yjam3 el Header, el Counter w el AutoTimer f page wa7da.

import { useState } from 'react';
import Header from './components/Header';
import Counter from './components/Counter';
import AutoTimer from './components/AutoTimer';

function App() {
  // Français : État local pour monter ou démonter le chronomètre.
  // Derja : showTimer y9arrar ken el chronomètre mawjoud wala mech mawjoud.
  const [showTimer, setShowTimer] = useState(true);

  return (
    <div className="app-container">
      <Header
        titre="Mon Super Compteur React"
        sousTitre="Maîtrise des Hooks fondamentaux useState et useEffect"
      />

      <Counter />

      <section className="timer-section">
        <button
          type="button"
          className="btn btn-reset"
          onClick={() => setShowTimer((prev) => !prev)}
        >
          {showTimer ? 'Masquer le Chronomètre' : 'Afficher le Chronomètre'}
        </button>

        {/* Rendu conditionnel : le démontage déclenche le cleanup de l'intervalle. */}
        {/* Ken showTimer true narja3ou AutoTimer; ken false yetna7a w cleanup yekhdem. */}
        {showTimer && <AutoTimer />}
      </section>
    </div>
  );
}

export default App;
