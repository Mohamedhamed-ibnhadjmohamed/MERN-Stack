// Français : Chronomètre automatique avec nettoyage de l'intervalle au démontage.
// Derja : Chronomètre yzid kol seconde; nna7iw l'intervalle ki ydémonti bech ma tkounch fuite mémoire.

import { useEffect, useState } from 'react';

function AutoTimer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  // Français : L'effet redémarre uniquement lorsque isRunning change.
  // Derja : L'effet yebda ghir ki isRunning yetbaddel; el cleanup ywa9ef el timer.
  useEffect(() => {
    let intervalId = null;

    if (isRunning) {
      intervalId = setInterval(() => {
        // Français : Forme fonctionnelle pour ne pas dépendre de la valeur capturée.
        // Derja : Nestaamlou prev bech el compteur yzid mriguel kol seconde.
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    // Nettoyage obligatoire : évite les intervalles fantômes après démontage.
    // Cleanup obligatoire bech ma yebqach timer yekhdem mora démontage.
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isRunning]);

  return (
    <div className="timer-box">
      <span>
        Chronomètre automatique : <strong>{seconds}s</strong>
      </span>
      <button
        type="button"
        className="btn btn-timer"
        onClick={() => setIsRunning((prev) => !prev)}
      >
        {isRunning ? 'Pause' : 'Reprendre'}
      </button>
    </div>
  );
}

export default AutoTimer;
