import { NavLink } from 'react-router-dom';
import './Header.css';

function Header({ nbArticles }) {
  return (
    <header className="header">
      <NavLink to="/" className="header-logo">Blondy</NavLink>

      <nav className="header-nav">
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/catalogue">Catalogue</NavLink>
        <NavLink to="/panier">Panier ({nbArticles})</NavLink>
      </nav>
    </header>
  );
}
export default Header;