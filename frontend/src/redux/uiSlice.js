// Français : Slice Redux pour les notifications toast globales.
// Derja : El slice hedha ygerri notification toast elli tban fel coin mta3 l'écran.

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  message: '',
  visible: false,
  // Français : Identifiant interne pour redémarrer le timer même avec le même message.
  // Derja : toastId ykhallina n3awdou el timer 7atta ken el message kif kif.
  toastId: 0,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // Français : Affiche un message et force un nouveau rendu du toast.
    // Derja : Naffichiw message jdid w nzidou toastId bech el toast ytbaddel.
    showToast: (state, action) => {
      state.message = action.payload;
      state.visible = true;
      state.toastId += 1;
    },

    // Français : Masque le toast après son délai d'affichage.
    // Derja : Nkhabbiw el toast ba3d 3 secondes.
    hideToast: (state) => {
      state.visible = false;
    },
  },
});

export const { showToast, hideToast } = uiSlice.actions;
export default uiSlice.reducer;
