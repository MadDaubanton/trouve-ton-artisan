import React from 'react';
import './Footer.css';

const Footer = () => {
  return ( 
    <footer className="app-footer">
        <img src="src/assets/Bubble.svg" alt="Bubble" className="bubble" />
        <div className="footer-container">
            <div className="footer-logo">
                <img src="src/assets/aura-logo-footer.svg" alt="Logo region rhone alpes" width="300px"/>
            </div>
            <div className="footer-content row">
                <div className="text-block-footer col-md-4">
                  <h2>A propos</h2>
                  <p>Trouve Ton Artisan est une plateforme qui vous aide à trouver les meilleurs artisans près de chez vous.</p>
                </div>
                <div className="text-block-footer col-md-4">
                    <p>
                        Mentions Légales <br />
                        Données personnelles <br />
                        Accesibilités <br />
                        Cookies <br />
                    </p>
                </div>
                <div className="text-block-footer col-md-4">
                    <h2>Lyon</h2>
                    <p>
                        101 cours Charlemagne <br />
                        CS 20033 <br />
                        69269 LYON CEDEX 02 <br />
                        France <br />
                        Ouvert du lundi au vendredi de 8h15 à 17h <br />
                        +33 (0)4 26 73 40 00 <br />
                    </p>
                </div>
            </div>
        </div>
        <img className="logo-transparent" src="src/assets/BackSVG.png" alt="Logo Rhone Alpes" />

    </footer>

  );
};

export default Footer;
