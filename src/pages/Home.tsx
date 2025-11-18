import React from 'react';
import './Home.scss';
import '../components/StarRating.scss'
import StarRating from '../components/StarRating';

import { topArtisans } from '../data/artisans';
import type { Artisan } from '../data/artisans';

// Définit le composant fonctionnel Home.
const Home = () => {
  return (
    <div className="container py-4">
      {/* Section expliquant comment trouver un artisan. */}
      <h1 className="home-titles">Comment trouver mon artisan⸱e ?</h1>
      <div className="block red mb-5"></div>
      <div className="how-to-container mb-5">
        <div className="row text-center align-items-start">
          {/* Affiche les étapes pour trouver un artisan. */}
          <div className="col-6 col-md-3">
            <div className="card h-100">
              <div className="card-body">
                <div className="block blue mb-3"></div>
                <p className="card-text">Choisir la catégorie d'artisanat dans le menu.</p>
              </div>
            </div>
          </div>
          <div className="col-6 col-md-3 stagger-down">
            <div className="card h-100">
              <div className="card-body">
                <div className="block deep-blue mb-3"></div>
                <p className="card-text">Choisir un⸱e artisan⸱e.</p>
              </div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="card h-100">
              <div className="card-body">
                <div className="block green mb-3"></div>
                <p className="card-text">Lae contacter via le formulaire de contact.</p>
              </div>
            </div>
          </div>
          <div className="col-6 col-md-3 stagger-down">
            <div className="card h-100">
              <div className="card-body">
                <div className="block red mb-3"></div>
                <p className="card-text">Une réponse sera apportée sous 48h.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section présentant les artisans du mois. */}
      <h1 className="home-titles">Artisan⸱e⸱s du mois</h1>
      <div className="block green" mb-4></div>
      <div className="row g-4">
        {/* Créer une carte pour les 3 top artisants du fichier data.json et les affiche. */}
        {topArtisans.slice(0,3).map((artisan: Artisan) => (
          <div key={artisan.id} className="col-md-4">
            <div className="card h-100 artisan-card">
              <div className="card-body d-flex flex-column">
                <h5 className='card-title artisan-name'>{artisan.name}</h5>
                <h6 className='card-subtitle mb-2 text-muted'>{artisan.specialty}</h6>
                <p className="card-text artisan-location">{artisan.location}</p>
                <div className="mt-auto">
                  <StarRating rating={parseFloat(artisan.note)}/>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Home;
