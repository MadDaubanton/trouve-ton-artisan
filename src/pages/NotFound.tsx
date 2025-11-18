import React from 'react';
import './NotFound.scss';

const NotFound = () => {
  return (
    <div className="container py-4">
    <div className="not-found">
      <h1>Erreur 404 </h1>
      <div className="block red"></div>
      <p>Cette page n'existe pas ! Elle n'a jamais franchi la ligne d'arrivée.</p>
      <img src="src/assets/ERREUR 404-VISU.jpg" alt="Cette page n'existe pas ! Elle n'a jamais franchi la ligne d'arrivée.<" />
    </div>
    </div>
  );
};

export default NotFound;