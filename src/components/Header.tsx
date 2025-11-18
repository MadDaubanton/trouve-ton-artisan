import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.scss';

const Header = () => {

  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery('');
    }
  }
  return (
    <header className="app-header d-flex flex-wrap justify-content-center">
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            <img className="logo" src="src/assets/Logo.png" alt="Logo trouve ton artisant" height="90px"></img>
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" aria-current="page" to="/search?q=Bâtiment">Bâtiment</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/search?q=Services">Services</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/search?q=Fabrication">Fabrication</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/search?q=Alimentation">Alimentation</Link>
              </li>
            </ul>
            <form className="d-flex" role="search" onSubmit={handleSearchSubmit}>
              <input className="form-control me-2" type="search" placeholder="Rechercher" aria-label="Rechercher" value={query} onChange={(e) => setQuery(e.target.value)} />
              <button className="btn btn-outline-primary" type="submit">Rechercher</button>
            </form>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
