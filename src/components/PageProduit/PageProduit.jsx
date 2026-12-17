import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import produits from '../../produits.js';
import SelecteurTeinte from '../SelecteurTeinte/SelecteurTeinte.jsx';
import SelecteurQuantite from '../SelecteurQuantite/SelecteurQuantite.jsx';
import './PageProduit.css';

function PageProduit({ onAjouterAuPanier }) {
  const { id } = useParams();
  const produit = produits.find(p => p.id === Number(id));

  const [teinteChoisie, setTeinteChoisie] = useState(produit ? produit.teintes[0].nom : "");
  const [quantite, setQuantite] = useState(1);
  const [ajoute, setAjoute] = useState(false);

  function ajouter() {
    onAjouterAuPanier(produit.id, teinteChoisie, quantite);
    setAjoute(true);
  }

  if (!produit) {
    return (
      <main>
        <p>Ce produit n'existe pas.</p>
        <Link to="/catalogue">Retour au catalogue</Link>
      </main>
    );
  }

  const couleur = produit.teintes.find(t => t.nom === teinteChoisie).couleur;

  return (
    <main className="page-produit">
      <Link to="/catalogue" className="retour">← Retour au catalogue</Link>

      <div className="produit-contenu">
        {produit.image ? (
          <img src={produit.image} alt={produit.nom} className="produit-visuel" />
        ) : (
          <div className="produit-visuel" style={{ backgroundColor: couleur }}></div>
        )}

        <div className="produit-infos">
          <span className="produit-categorie">{produit.categorie}</span>
          <h1>{produit.nom}</h1>
          <p className="produit-note">★ {produit.note}</p>
          <p className="produit-prix">{produit.prix.toFixed(2)} €</p>
          <p>{produit.description}</p>

          <SelecteurTeinte
            teintes={produit.teintes}
            teinteChoisie={teinteChoisie}
            onChoisir={setTeinteChoisie}
          />

          <SelecteurQuantite quantite={quantite} max={10} onChange={setQuantite} />

          <p>Total : {(produit.prix * quantite).toFixed(2)} €</p>

          <button className="produit-bouton" onClick={ajouter}>Ajouter au panier</button>
          {ajoute && <p className="produit-confirmation">Ajouté au panier ✓</p>}
        </div>
      </div>
    </main>
  );
}

export default PageProduit;