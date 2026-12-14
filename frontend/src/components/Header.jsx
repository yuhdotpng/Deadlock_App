import './Header.css'
import { Link } from 'react-router-dom';

function Header() {


  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="app-title">DeadLock Information App</Link>
        <nav className="nav-links">
          <Link to= "/items" className="nav-link">Items</Link>
          <Link to= "/builds" className="nav-link">Builds</Link>
          <Link to= "/favorites" className="nav-link">Favorites</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;