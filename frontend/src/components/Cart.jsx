// Français : Panier connecté au store Redux avec gestion des quantités et code promo.
// Derja : Panier y9ra items mel Redux, ybaddel les quantités w y9bal code promo.

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addItem,
  removeItem,
  clearCart,
  applyPromoCode,
} from '../redux/cartSlice';

function Cart() {
  const { items, totalCount, totalPrice, discountPercent } = useSelector(
    (state) => state.cart,
  );
  const dispatch = useDispatch();
  const [promoCode, setPromoCode] = useState('');

  // Français : Montant après remise, affiché en vert quand un code est appliqué.
  // Derja : Montant ba3d el remise, yban b loun akhdher ki el code yekhdem.
  const montantRemise = totalPrice * (1 - discountPercent / 100);
  const montantAffiche = Number.isInteger(montantRemise)
    ? montantRemise
    : montantRemise.toFixed(2);

  const handleApplyPromo = (event) => {
    event.preventDefault();
    dispatch(applyPromoCode(promoCode.trim().toUpperCase()));
  };

  return (
    <aside className="cart-card">
      <div className="cart-header">
        <h3>Mon Panier Redux</h3>
        {items.length > 0 && (
          <button
            type="button"
            className="btn btn-clear"
            onClick={() => dispatch(clearCart())}
          >
            Vider
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="cart-empty">Le panier est actuellement vide.</p>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.id} className="cart-row">
              <span>
                {item.name} ({item.price} DT x {item.quantity})
              </span>

              <div className="cart-quantity">
                <button
                  type="button"
                  onClick={() => dispatch(removeItem(item.id))}
                  aria-label={`Retirer ${item.name}`}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => dispatch(addItem(item))}
                  aria-label={`Ajouter ${item.name}`}
                >
                  +
                </button>
              </div>
            </div>
          ))}

          <p>
            Nombre total d'articles : <strong>{totalCount}</strong>
          </p>
          <p>
            Montant Total : <strong>{totalPrice} DT</strong>
          </p>

          {discountPercent > 0 && (
            <p className="cart-discount">
              Montant remisé ({discountPercent}%) : <strong>{montantAffiche} DT</strong>
            </p>
          )}
        </>
      )}

      <form className="promo-form" onSubmit={handleApplyPromo}>
        <label htmlFor="promo">Code promo :</label>
        <div className="promo-row">
          <input
            id="promo"
            type="text"
            value={promoCode}
            onChange={(event) => setPromoCode(event.target.value)}
            placeholder="POLY2027"
          />
          <button type="submit" className="btn btn-promo">
            Appliquer
          </button>
        </div>
      </form>
    </aside>
  );
}

export default Cart;
