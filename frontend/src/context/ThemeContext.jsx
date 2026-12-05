/* oxlint-disable react/only-export-components */
// Français : Le fichier regroupe volontairement le contexte, le Provider et le hook, comme dans le PDF.
// Derja : 3andna 3 components f fichier wa7ed 3ala 9asd, kima fel PDF.

import { createContext, useContext, useEffect, useState } from 'react';

// Français : Le canal est créé une seule fois, en dehors de tout composant.
// Derja : Nsna3ou el canal marra wa7da, barra mel composants.
export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // Français : Initialisation paresseuse depuis localStorage pour restaurer le thème.
  // Derja : N9raw el thème mel localStorage bech yeb9a kif ma howa mora F5.
  const [theme, setTheme] = useState(() => {
    const sauvegarde = localStorage.getItem('app_theme');
    return sauvegarde === 'dark' ? 'dark' : 'light';
  });

  // Français : Sauvegarde automatique du thème à chaque changement.
  // Derja : Kol ma yetbaddel el thème, nsejjlou fel localStorage.
  useEffect(() => {
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  // Français : Fonction partagée pour basculer entre clair et sombre.
  // Derja : toggleTheme tbadlel el thème bin light w dark.
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Français : Hook personnalisé qui vérifie que le composant est bien dans le Provider.
// Derja : useTheme tverifi elli el composant mawjoud fel ThemeProvider, sinon tsa7a7 erreur.
export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme doit être utilisé à l'intérieur d'un <ThemeProvider>");
  }

  return context;
}
