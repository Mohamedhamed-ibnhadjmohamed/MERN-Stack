// Français : Compteur interactif avec useState, useEffect, localStorage et limites.
// Derja : El compteur hedha yestaamel useState w useEffect; ysejjel fel localStorage w 3andou limites.

import { useCallback, useEffect, useState } from 'react';

// Français : Bornes du compteur imposées par le Défi 1.
// Derja : Limites mta3 compteur : maximum +50 w minimum -50.
const MAX = 50;
const MIN = -50;

function Counter() {
  // Français : Initialisation paresseuse depuis localStorage pour restaurer la valeur.
  // Derja : N9raw el valeur mel localStorage bech teb9a mawjouda mora F5.
  const [count, setCount] = useState(() => {
    const sauvegarde = localStorage.getItem('mon_compteur_valeur');
    if (sauvegarde === null) return 0;

    const valeur = parseInt(sauvegarde, 10);
    return Number.isNaN(valeur) ? 0 : valeur;
  });

  const [step, setStep] = useState(1);
  const [message, setMessage] = useState('Aucun clic pour le moment');
  const [totalClics, setTotalClics] = useState(0);

  // Français : Défi 2 : restauration du tableau d'historique depuis localStorage.
  // Derja : N3awdou njibou l'historique mel localStorage; ken fama erreur narja3ou tableau feragh.
  const [historique, setHistorique] = useState(() => {
    try {
      const sauvegarde = localStorage.getItem('mon_compteur_historique');
      if (!sauvegarde) return [];

      const historiqueSauvegarde = JSON.parse(sauvegarde);
      return Array.isArray(historiqueSauvegarde) ? historiqueSauvegarde : [];
    } catch {
      return [];
    }
  });

  // Français : Effet A : synchroniser le titre de l'onglet avec la valeur du compteur.
  // Derja : Kol ma yetbaddel count, nbadlou titre mta3 l'onglet.
  useEffect(() => {
    document.title = 'Compteur : ' + count;
  }, [count]);

  // Français : Effet B : sauvegarde automatique de la valeur du compteur.
  // Derja : Nsejjelou el valeur fel localStorage automatiquement.
  useEffect(() => {
    localStorage.setItem('mon_compteur_valeur', count.toString());
  }, [count]);

  // Français : Défi 2 : sauvegarde de l'historique à chaque modification.
  // Derja : Nsejjelou el historique b JSON.stringify kol ma yetbaddel.
  useEffect(() => {
    localStorage.setItem('mon_compteur_historique', JSON.stringify(historique));
  }, [historique]);

  // Français : Incrémentation avec contrôle du seuil maximal.
  // Derja : Nzidou el pas ken ma nfoutouch +50; sinon na3tiw message limite.
  const incrementer = useCallback(() => {
    if (count + step > MAX) {
      setMessage('Seuil maximal de 50 atteint !');
      return;
    }

    // Français : Forme fonctionnelle du setter pour utiliser la valeur précédente exacte.
    // Derja : Nestaamlou setCount((prev) => ...) bech nakhdhou el valeur elli 9balha.
    setCount((prev) => prev + step);
    setMessage(`Ajout de ${step}`);
    setTotalClics((prev) => prev + 1);

    // Français : Nouveau tableau via spread : aucune mutation directe de l'état.
    // Derja : Nsna3ou tableau jdid b spread; ma nastamlouch push 3al état.
    setHistorique((prev) => [...prev, `+${step}`]);
  }, [count, step]);

  // Français : Décrémentation avec contrôle du seuil minimal.
  // Derja : Nna9sou el pas ken ma nzich 9al -50; sinon na3tiw message limite.
  const decrementer = useCallback(() => {
    if (count - step < MIN) {
      setMessage('Seuil minimal de -50 atteint !');
      return;
    }

    setCount((prev) => prev - step);
    setMessage(`Retrait de ${step}`);
    setTotalClics((prev) => prev + 1);
    setHistorique((prev) => [...prev, `-${step}`]);
  }, [count, step]);

  // Français : Remise à zéro du compteur et de l'historique.
  // Derja : Nrajja3ou compteur l 0 w nfarghou l'historique.
  const reinitialiser = useCallback(() => {
    setCount(0);
    setMessage('Remise à zéro');
    setTotalClics((prev) => prev + 1);
    setHistorique([]);
  }, []);

  // Français : Défi 3 : contrôle au clavier avec nettoyage de l'écouteur.
  // Derja : Les flèches up/down ybaddlou compteur; nna7iw l'écouteur ki nbadlou wala ki ydémonti.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        incrementer();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        decrementer();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Fonction de nettoyage obligatoire pour éviter les écouteurs multiples.
    // Nettoyage lezm bech ma yebqawch des écouteurs multiples.
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [incrementer, decrementer]);

  // Français : Classe de couleur selon le signe du compteur.
  // Derja : Vert ki positif, a7mar ki négatif, neutre ki 0.
  const classeCouleur = count > 0 ? 'positive' : count < 0 ? 'negative' : 'zero';

  return (
    <section className="counter-card">
      <div className={`counter-display ${classeCouleur}`}>{count}</div>

      <div className="btn-group">
        <button type="button" className="btn btn-dec" onClick={decrementer}>
          -{step}
        </button>
        <button type="button" className="btn btn-reset" onClick={reinitialiser}>
          Reset
        </button>
        <button type="button" className="btn btn-inc" onClick={incrementer}>
          +{step}
        </button>
      </div>

      <div className="step-control">
        <label htmlFor="step">Pas d'incrémentation :</label>
        <select
          id="step"
          value={step}
          onChange={(event) => setStep(parseInt(event.target.value, 10))}
        >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="5">5</option>
          <option value="10">10</option>
        </select>
      </div>

      <div className="history-card">
        <p className={message.startsWith('Seuil') ? 'message-limite' : ''}>
          <strong>Dernière action :</strong> {message}
        </p>
        <p>
          <strong>Total des clics :</strong> {totalClics}
        </p>
        <p>
          <strong>Historique :</strong>{' '}
          {historique.length > 0 ? historique.join(', ') : 'Aucune action'}
        </p>
      </div>
    </section>
  );
}

export default Counter;
