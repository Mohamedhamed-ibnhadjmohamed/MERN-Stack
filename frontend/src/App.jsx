// Français : Table de routage principale de la SPA (React Router v6) + routes protégées.
// Derja : Houni n7ottou les routes; /nouveau ma7mya b ProtectedRoute.

import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import Accueil from './pages/Accueil';
import ArticleList from './pages/ArticleList';
import ArticleDetail from './pages/ArticleDetail';
import ArticleCreate from './pages/ArticleCreate';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/ProtectedRoute';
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
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />

          {/* Français : /nouveau est protégé, il faut être connecté. */}
          {/* Derja : /nouveau ma7mya; lezm login 9bal ma todkhol. */}
          <Route
            path="nouveau"
            element={
              <ProtectedRoute>
                <ArticleCreate />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>

      <NotificationToast />
    </div>
  );
}

export default App;
