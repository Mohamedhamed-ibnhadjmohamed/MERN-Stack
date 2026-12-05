// Français : Table de routage principale de la SPA (React Router v6).
// Derja : Houni n7ottou les routes mta3 l'application; kol URL taffichi page.

import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import Accueil from './pages/Accueil';
import ArticleList from './pages/ArticleList';
import ArticleDetail from './pages/ArticleDetail';
import ArticleCreate from './pages/ArticleCreate';
import NotFound from './pages/NotFound';
import NotificationToast from './components/NotificationToast';
import { useTheme } from './context/ThemeContext';

function App() {
  const { theme } = useTheme();

  return (
    <div className={`app-wrapper ${theme}`}>
      <Routes>
        {/* Français : Route parente = layout persistant (Navbar + Outlet + Footer). */}
        {/* Derja : Route parent tkhalli Navbar/Footer dima mawjoudin, w Outlet yetbaddel. */}
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Accueil />} />
          <Route path="articles" element={<ArticleList />} />
          <Route path="articles/:id" element={<ArticleDetail />} />
          <Route path="nouveau" element={<ArticleCreate />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>

      <NotificationToast />
    </div>
  );
}

export default App;
