// Français : Catalogue statique qui envoie des actions Redux et affiche un toast.
// Derja : Catalogue yab3ath addItem l Redux w yaffichi notification ki nzidou produit.

import { useDispatch } from 'react-redux';
import { addItem } from '../redux/cartSlice';
import { showToast } from '../redux/uiSlice';

const PRODUCTS = [
  { id: 1, name: 'Ecran UltraWide 4K 34"', price: 850, category: 'Affichage' },
  { id: 2, name: 'Clavier Mecanique RGB', price: 180, category: 'Peripherique' },
  { id: 3, name: 'Souris Sans Fil Ergonomique', price: 95, category: 'Accessoire' },
  { id: 4, name: 'Casque Haute Fidelite ANC', price: 320, category: 'Audio' },
];

function ProductList() {
  const dispatch = useDispatch();

  // Français : Un clic ajoute l'article et déclenche la notification globale.
  // Derja : Click wa7ed yzid article fel panier w yaffichi toast.
  const handleAdd = (product) => {
    dispatch(addItem(product));
    dispatch(showToast(`${product.name} ajouté au panier !`));
  };

  return (
    <div className="product-grid">
      {PRODUCTS.map((product) => (
        <article key={product.id} className="product-card">
          <span className="product-category">{product.category}</span>
          <h4>{product.name}</h4>
          <span className="product-price">{product.price} DT</span>
          <button type="button" className="btn btn-add" onClick={() => handleAdd(product)}>
            + Ajouter
          </button>
        </article>
      ))}
    </div>
  );
}

export default ProductList;
