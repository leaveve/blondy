import produits from '../../produits.js';
import ListeProduits from '../ListeProduits/ListeProduits.jsx';
import './PageCatalogue.css';

function PageCatalogue() {
  return (
    <main>
      <div className="catalogue-banniere">
        <h1>Tous les produits</h1>
      </div>

      <p className="catalogue-nombre">{produits.length} produits</p>

      <ListeProduits produits={produits} />
    </main>
  );
}

export default PageCatalogue;