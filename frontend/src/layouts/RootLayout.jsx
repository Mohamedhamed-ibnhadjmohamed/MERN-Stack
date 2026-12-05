// Français : Gabarit persistant avec Navbar/Footer fixes et zone Outlet pour les pages.
// Derja : Layout thabet: Navbar w Footer dima mawjoudin, w Outlet yetbaddel selon la page.

import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function RootLayout() {
  return (
    <div className="app-shell">
      <Navbar />

      <main className="page-main">
        {/* Français : React Router injecte ici la page active (Accueil, Articles, etc.). */}
        {/* Derja : Houni React Router y7ot el page elli active, bla ma y3awed ychargi kol chay. */}
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default RootLayout;
