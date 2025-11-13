import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <h1>Comment trouver mon artisan.e ?</h1>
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
          <p className="card-home-text">Lea contacter via le formulaire de contact.</p>
        </div>
        <div className="card-home bottom">
        <div className="block deep-blue"></div>
          <p className="card-home-text">Une réponse sera apportée sous 48h.</p>
        </div>
      </div>

      <h1>Artisan.e.s du mois</h1>
      <div className="block green"></div>
    </div>
  );
};

export default Home;
