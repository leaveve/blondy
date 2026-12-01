import CarteProduit from '../CarteProduit/CarteProduit.jsx';
import './ListeProduits.css';

function ListeProduits({ produits }) {
  return (
    <div className="liste-produits">
      {produits.map(produit => (
        <CarteProduit key={produit.id} produit={produit} />
      ))}
    </div>
  );
}

export default ListeProduits;