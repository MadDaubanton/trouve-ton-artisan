import React from 'react';
import './Home.css';
import '../components/StarRating.css'
import StarRating from '../components/StarRating';

import { topArtisans } from '../data/artisans';

const Home = () => {
  return (
    <div className="home-container">
      <h1 className="home-titles">Comment trouver mon artisan.e ?</h1>
      <div className="block red"></div>

      <div className="main-container">
        <div className="card-home top">
          <div className="block green"></div>
          <p className="card-home-text">Choisir la catégorie d'artisanat dans le menu.</p>
        </div>
        <div className="card-home bottom">
          <div className="block red"></div>
          <p className="card-home-text">Choisir un.e artisan.e.</p>
        </div>
        <div className="card-home top">
          <div className="block blue"></div>
          <p className="card-home-text">Lae contacter via le formulaire de contact.</p>
        </div>
        <div className="card-home bottom">
          <div className="block deep-blue"></div>
          <p className="card-home-text">Une réponse sera apportée sous 48h.</p>
        </div>
      </div>

      <h1 className="home-titles">Artisan.e.s du mois</h1>
      <div className="block green"></div>

      <div className="month-container">
        {topArtisans[0] && (       
        <div className="month-card">
          <p className="month-name">{topArtisans[0].name}</p>
          <StarRating rating={parseFloat(topArtisans[0].note)} />
          <p className="month-job">{topArtisans[0].specialty}</p>
          <p className="month-location">{topArtisans[0].location}</p>
        </div>
         )}
        {topArtisans[1] && (       
        <div className="month-card">
          <p className="month-name">{topArtisans[1].name}</p>
          <StarRating rating={parseFloat(topArtisans[1].note)} />
          <p className="month-job">{topArtisans[1].specialty}</p>
          <p className="month-location">{topArtisans[1].location}</p>
        </div>
         )}
         {topArtisans[2] && (       
          <div className="month-card">
            <p className="month-name">{topArtisans[2].name}</p>
            <StarRating rating={parseFloat(topArtisans[2].note)} />
            <p className="month-job">{topArtisans[2].specialty}</p>
            <p className="month-location">{topArtisans[2].location}</p>
          </div>
           )}
      </div>
    </div>
  );
};

export default Home;
