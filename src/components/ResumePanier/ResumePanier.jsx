import produits from '../../produits.js';
import './ResumePanier.css';

const SEUIL_LIVRAISON = 50;
const FRAIS_LIVRAISON = 4.90;

function ResumePanier({ panier }) {
  const sousTotal = panier.reduce((total, a) => {
    const produit = produits.find(p => p.id === a.id);
    return total + produit.prix * a.quantite;
  }, 0);

  const livraisonOfferte = sousTotal >= SEUIL_LIVRAISON;
  const frais = livraisonOfferte ? 0 : FRAIS_LIVRAISON;
  const total = sousTotal + frais;
  const reste = SEUIL_LIVRAISON - sousTotal;

  return (
    <div className="resume-panier">
      {livraisonOfferte ? (
        <p className="resume-message">Livraison offerte ✓</p>
      ) : (
        <p className="resume-message">
          Plus que {reste.toFixed(2)} € pour la livraison offerte
        </p>
      )}

      <p>Sous-total : {sousTotal.toFixed(2)} €</p>
      <p>Livraison : {livraisonOfferte ? "offerte" : `${frais.toFixed(2)} €`}</p>
      <p className="resume-total">Total : {total.toFixed(2)} €</p>
    </div>
  );
}

export default ResumePanier;