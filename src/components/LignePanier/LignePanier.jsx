import produits from '../../produits.js';
import SelecteurQuantite from '../SelecteurQuantite/SelecteurQuantite.jsx';
import './LignePanier.css';

function LignePanier({ article, onModifierQuantite, onRetirer }) {
  const produit = produits.find(p => p.id === article.id);
  const couleur = produit.teintes.find(t => t.nom === article.teinte).couleur;

  return (
    <div className="ligne-panier">
      {produit.image ? (
        <img src={produit.image} alt={produit.nom} className="ligne-visuel" />
      ) : (
        <div className="ligne-visuel" style={{ backgroundColor: couleur }}></div>
      )}

      <div className="ligne-infos">
        <h3>{produit.nom}</h3>
        <p>Teinte : {article.teinte}</p>
        <p>{produit.prix.toFixed(2)} € l'unité</p>
      </div>

      <SelecteurQuantite
        quantite={article.quantite}
        max={10}
        onChange={q => onModifierQuantite(article.id, article.teinte, q)}
      />

      <p className="ligne-total">{(produit.prix * article.quantite).toFixed(2)} €</p>

      <button className="ligne-retirer" onClick={() => onRetirer(article.id, article.teinte)}>
        Retirer
      </button>
    </div>
  );
}

export default LignePanier;