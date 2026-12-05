// Français : Instance Axios centralisée pour appeler l'API Express du projet.
// Derja : N7ottou Axios f blassa wa7da bech kol page t3ayet l'API b nafs el config.

import axios from 'axios';

// Français : L'URL de base pointe vers le backend local du projet (port 3000).
// Derja : baseURL yhezz lel backend mta3na 3al port 3000.
const api = axios.create({
  baseURL: 'http://localhost:3000/api',
});

// Français : Si un token JWT existe, on l'attache automatiquement (compatibilité Séance 4).
// Derja : Ken fama token JWT fel localStorage, nzidouh fel header bech les routes protégées yekhdmou.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
