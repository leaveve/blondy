import './CarteProduit.css';
import { Link } from 'react-router-dom';

function CarteProduit({ produit }) {
  return (
    <div className="carte-produit">
      <Link to={`/produit/${produit.id}`} className="carte-lien">
        {produit.image ? (
          <img src={produit.image} alt={produit.nom} className="carte-visuel" />
        ) : (
          <div
            className="carte-visuel"
            style={{ backgroundColor: produit.teintes[0].couleur }}
          ></div>
        )}
      </Link>

      <h3 className="carte-nom">{produit.nom}</h3>
      <p className="carte-prix">{produit.prix.toFixed(2)} €</p>

      <Link to={`/produit/${produit.id}`} className="carte-bouton">
        Voir le produit
      </Link>
    </div>
  );
}

export default CarteProduit;