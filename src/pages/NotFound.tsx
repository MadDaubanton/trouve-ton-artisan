import React from 'react';
import './NotFound.scss';

// Le composant NotFound est affiché lorsque l'utilisateur navigue vers une URL qui ne correspond à aucune route définie.
const NotFound = () => {
  return (
    // Conteneur principal pour la page 404.
    <div className="container py-4">
      <div className="not-found">
        <h1>Erreur 404 </h1>
        <div className="block red"></div>
        {/* Message expliquant que la page n'a pas été trouvée. */}
        <p>Cette page n'existe pas ! Elle n'a jamais franchi la ligne d'arrivée.</p>
        {/* Image illustrant l'erreur 404. */}
        <img src="src/assets/ERREUR 404-VISU.jpg" alt="Cette page n'existe pas ! Elle n'a jamais franchi la ligne d'arrivée.<" />
      </div>
    </div>
  );
};

export default NotFound;