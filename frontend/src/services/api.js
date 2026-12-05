// Français : Instance Axios centralisée + intercepteurs JWT (lecture Store Redux).
// Derja : Axios mriguel f blassa wa7da; interceptor yzid token w ykhdem logout ken 401.

import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/authSlice';

// Français : URL d'API dynamique (Vercel/production) avec fallback local backend (port 3000).
// Derja : baseURL tekhou mel VITE_API_URL ken fama, sinon tekhdem b localhost:3000.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
});

// Français : Avant chaque requête, on lit le token dans le Store Redux.
// Derja : 9bal kol requête, n9raw token mel store w nzidouh fel header.
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token || localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Français : Défi 2 - si le serveur renvoie 401, on déconnecte et on redirige vers /login.
// Derja : Ken serveur yrajja3 401, na3mlou logout w nhezzou l'utilisateur lel /login.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || '';
    const isAuthAttempt = url.includes('/users/login') || url.includes('/users/register');

    if (error.response?.status === 401 && !isAuthAttempt) {
      store.dispatch(logout());
      window.location.href = '/login';
    }

    return Promise.reject(error);
  },
);

export default api;
