import './Footer.scss';
import bubbleSvg from '../assets/Bubble.svg';
import logoFooter from '../assets/aura-logo-footer.svg';

// Le composant Footer représente le pied de page de l'application.
const Footer = () => {
  return ( 
    // La balise sémantique <footer> pour le pied de page, avec une classe pour le style.
    <footer className="app-footer">
        {/* Image décorative de bulle. */}
        <img src={bubbleSvg} alt="Bubble" className="bubble" />
        {/* Conteneur principal du pied de page. */}
        <div className="container">
            {/* Section du logo dans le pied de page. */}
            <div className="footer-logo">
                <img src={logoFooter} alt="Logo region rhone alpes" width="300px"/>
            </div>
            {/* Contenu principal du pied de page, organisé en grille (row). */}
            <div className="footer-content row">
                {/* Bloc de texte "A propos". */}
                <div className="text-block-footer col-md-4">
                  <h2>A propos</h2>
                  <p>Trouve Ton Artisan est une plateforme qui vous aide à trouver les meilleurs artisans près de chez vous.</p>
                </div>
                {/* Bloc de texte contenant des liens légaux. */}
                <div className="text-block-footer col-md-4">
                    <p>
                        Mentions Légales <br />
                        Données personnelles <br />
                        Accesibilités <br />
                        Cookies <br />
                    </p>
                </div>
                {/* Bloc de texte avec les coordonnées de Lyon. */}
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
    </footer>

  );
};
export default Footer;
