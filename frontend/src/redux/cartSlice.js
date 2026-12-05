// Français : Slice Redux du panier TechStore avec persistance localStorage et code promo.
// Derja : El slice hedha ygerri panier TechStore, ysejjlou fel localStorage w y9bal code promo.

import { createSlice } from '@reduxjs/toolkit';

const CART_STORAGE_KEY = 'techstore_cart';

// Français : Lecture défensive du panier sauvegardé.
// Derja : N9raw el panier mel localStorage; ken fama erreur wala données ghalta narja3ou [].
const chargerPanier = () => {
  try {
    const sauvegarde = localStorage.getItem(CART_STORAGE_KEY);
    if (!sauvegarde) return [];

    const items = JSON.parse(sauvegarde);
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
};

// Français : Calcul des totaux à partir des articles.
// Derja : Na7sbou totalCount w totalPrice mel liste mta3 les articles.
const calculerTotaux = (items) => ({
  totalCount: items.reduce((sum, item) => sum + item.quantity, 0),
  totalPrice: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
});

const itemsInitiaux = chargerPanier();
const totauxInitiaux = calculerTotaux(itemsInitiaux);

// Français : Recalcul et sauvegarde après chaque mutation du panier.
// Derja : Kol ma yetbaddel el panier, n3awdou na7sbou les totaux w nsejjlou fel localStorage.
const recalculateTotals = (state) => {
  state.totalCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
  state.totalPrice = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: itemsInitiaux,
    totalCount: totauxInitiaux.totalCount,
    totalPrice: totauxInitiaux.totalPrice,
    discountPercent: 0,
  },
  reducers: {
    // Français : Ajoute un produit ou augmente sa quantité s'il existe déjà.
    // Derja : Nzidou produit jdid, wala ken mawjoud nzidou 3adadou.
    addItem: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }

      recalculateTotals(state);
    },

    // Français : Diminue la quantité ou retire l'article quand elle atteint zéro.
    // Derja : Nna9sou quantité; ken tousel l 0 nna7iw el article mel panier.
    removeItem: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload);

      if (existing) {
        if (existing.quantity > 1) {
          existing.quantity -= 1;
        } else {
          state.items = state.items.filter((item) => item.id !== action.payload);
        }
      }

      recalculateTotals(state);
    },

    // Français : Vide le panier et réinitialise aussi la remise.
    // Derja : Nfarghou el panier w nrajja3ou el remise l 0.
    clearCart: (state) => {
      state.items = [];
      state.totalCount = 0;
      state.totalPrice = 0;
      state.discountPercent = 0;

      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    },

    // Français : Applique une remise de 20 % uniquement avec le code POLY2027.
    // Derja : Code POLY2027 ya3ti remise 20%; ay code akhor yrajja3 el remise l 0.
    applyPromoCode: (state, action) => {
      state.discountPercent = action.payload === 'POLY2027' ? 20 : 0;
    },
  },
});

export const { addItem, removeItem, clearCart, applyPromoCode } = cartSlice.actions;
export default cartSlice.reducer;
