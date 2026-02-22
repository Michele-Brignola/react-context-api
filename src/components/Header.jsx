import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <nav className="container bg-body-tertiary navbar navbar-expand-lg">
      <div className="container-fluid">
        <NavLink to="/" className="nav-link fs-4">
          Navbar
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink to="/" className="nav-link">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/chi-siamo" className="nav-link">
                Chi siamo
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/prodotti" className="nav-link">
                Prodotti
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
