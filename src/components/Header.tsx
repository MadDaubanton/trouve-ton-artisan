import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.scss';
import logoImage from '../assets/Logo.png';

// Le composant Header représente l'en-tête de l'application, contenant la navigation et la barre de recherche.
const Header = () => {

  // Gère l'état de la requête de recherche saisie par l'utilisateur.
  const [query, setQuery] = useState('');
  // Hook pour la navigation programmatique.
  const navigate = useNavigate();

  // Gère la soumission du formulaire de recherche.
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Empêche le rechargement de la page.
    if (query.trim()) {
      // Redirige vers la page de recherche avec la requête de l'utilisateur.
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery(''); // Réinitialise le champ de recherche.
    }
  }
  // Rendu du composant d'en-tête.
  return (
    <header className="app-header">
      {/* Barre de navigation Bootstrap. */}
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container">
          {/* Logo du site, cliquable pour revenir à la page d'accueil. */}
          <Link className="navbar-brand" to="/">
            <img className="logo" src={logoImage} alt="Logo trouve ton artisant"></img>
          </Link>
          {/* Bouton pour afficher/masquer la navigation sur les petits écrans. */}
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          {/* Contenu de la barre de navigation qui peut être réduit. */}
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            {/* Liste des liens de navigation pour les catégories d'artisans. */}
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
            {/* Formulaire de recherche dans l'en-tête. */}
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
