import './CarteProduit.css';

function CarteProduit({ produit }) {
  return (
    <div className="carte-produit">
      <div
        className="carte-visuel"
        style={{ backgroundColor: produit.teintes[0].couleur }}
      ></div>

      <h3 className="carte-nom">{produit.nom}</h3>
      <p className="carte-prix">{produit.prix.toFixed(2)} €</p>

      <button className="carte-bouton">Ajouter au panier</button>
    </div>
  );
}

export default CarteProduit;