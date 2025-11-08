import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Congreso TIC's
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link to="/participantes" className="navbar-link">
              Participantes
            </Link>
          </li>
          <li>
            <Link to="/registro" className="navbar-link">
              Registro
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
