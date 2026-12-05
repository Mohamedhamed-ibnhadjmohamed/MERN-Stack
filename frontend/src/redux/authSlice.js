// Français : Slice Redux pour l'authentification (token + utilisateur) avec persistance localStorage.
// Derja : Slice mta3 auth ykhabi token w user fel Redux w fel localStorage bech yeb9a connecté.

import { createSlice } from '@reduxjs/toolkit';

// Français : Lecture synchrone au démarrage pour restaurer la session après F5.
// Derja : N9raw mel localStorage direct ki yabda el app bech ma ytirch el login.
const savedUser = localStorage.getItem('user');

const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  token: localStorage.getItem('token') || null,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Français : Connexion réussie -> on stocke token/user dans Redux et localStorage.
    // Derja : Ki login ykhdem, nsajjlou token w user fel store w fel localStorage.
    loginSuccess: (state, action) => {
      const { token, user } = action.payload;
      state.token = token;
      state.user = user;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    },

    // Français : Déconnexion -> on vide Redux et localStorage.
    // Derja : Ki yenzel logout, nfasskhou kol chay mel store w mel localStorage.
    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
