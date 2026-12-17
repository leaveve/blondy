import { Link } from 'react-router-dom';
import LignePanier from '../LignePanier/LignePanier.jsx';
import ResumePanier from '../ResumePanier/ResumePanier.jsx';

function PagePanier({ panier, onModifierQuantite, onRetirer }) {
  if (panier.length === 0) {
    return (
      <main>
        <h1>Mon panier</h1>
        <p>Votre panier est vide.</p>
        <Link to="/catalogue">Voir le catalogue</Link>
      </main>
    );
  }

  return (
    <main>
      <h1>Mon panier</h1>

      {panier.map(article => (
        <LignePanier
          key={`${article.id}-${article.teinte}`}
          article={article}
          onModifierQuantite={onModifierQuantite}
          onRetirer={onRetirer}
        />
      ))}

      <ResumePanier panier={panier} />
    </main>
  );
}

export default PagePanier;