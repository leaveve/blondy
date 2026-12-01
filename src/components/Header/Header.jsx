import { NavLink } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <NavLink to="/" className="header-logo">Blondy</NavLink>

      <nav className="header-nav">
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/catalogue">Catalogue</NavLink>
      </nav>
    </header>
  );
}

export default Header;