// Français : Store central Redux Toolkit qui assemble panier, UI et authentification.
// Derja : El store hedha yjam3 cart, ui w auth f blassa wa7da.

import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import uiReducer from './uiSlice';
import authReducer from './authSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui: uiReducer,
    auth: authReducer,
  },
});
