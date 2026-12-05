// Français : Store central Redux Toolkit qui assemble le panier et l'interface.
// Derja : El store hedha yjam3 cart w ui f état global wa7ed.

import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import uiReducer from './uiSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui: uiReducer,
  },
});
