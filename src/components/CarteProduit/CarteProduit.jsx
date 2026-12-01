import './CarteProduit.css';
import { Link } from 'react-router-dom';

function CarteProduit({ produit }) {
  return (
    <div className="carte-produit">
      <Link to={`/produit/${produit.id}`} className="carte-lien">
        <div
          className="carte-visuel"
          style={{ backgroundColor: produit.teintes[0].couleur }}
        ></div>
      </Link>

      <h3 className="carte-nom">{produit.nom}</h3>
      <p className="carte-prix">{produit.prix.toFixed(2)} €</p>

      <button className="carte-bouton">Ajouter au panier</button>
    </div>
  );
}

export default CarteProduit;