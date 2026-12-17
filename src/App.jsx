import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header/Header.jsx';
import PageAccueil from './components/PageAccueil/PageAccueil.jsx';
import PageCatalogue from './components/PageCatalogue/PageCatalogue.jsx';
import PageProduit from './components/PageProduit/PageProduit.jsx';
import PagePanier from './components/PagePanier/PagePanier.jsx';

function App() {
  const [panier, setPanier] = useState([]);

  function ajouterAuPanier(id, teinte, quantite) {
    const dejaDansPanier = panier.find(a => a.id === id && a.teinte === teinte);

    if (dejaDansPanier) {
      setPanier(panier.map(a =>
        a.id === id && a.teinte === teinte
          ? { ...a, quantite: a.quantite + quantite }
          : a
      ));
    } else {
      setPanier([...panier, { id, teinte, quantite }]);
    }
  }

  function modifierQuantite(id, teinte, nouvelleQuantite) {
    setPanier(panier.map(a =>
      a.id === id && a.teinte === teinte ? { ...a, quantite: nouvelleQuantite } : a
    ));
  }

  function retirerDuPanier(id, teinte) {
    setPanier(panier.filter(a => !(a.id === id && a.teinte === teinte)));
  }

  const nbArticles = panier.reduce((total, a) => total + a.quantite, 0);

  return (
    <>
      <Header nbArticles={nbArticles} />
      <Routes>
        <Route path="/" element={<PageAccueil />} />
        <Route path="/catalogue" element={<PageCatalogue />} />
        <Route
          path="/produit/:id"
          element={<PageProduit onAjouterAuPanier={ajouterAuPanier} />}
        />
        <Route
          path="/panier"
          element={
            <PagePanier
              panier={panier}
              onModifierQuantite={modifierQuantite}
              onRetirer={retirerDuPanier}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;