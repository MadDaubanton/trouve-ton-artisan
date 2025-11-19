import React from 'react';
import { FaStar,  FaRegStar, FaStarHalfAlt } from 'react-icons/fa'

// Interface définissant les props attendues par le composant StarRating.
interface StarRatingProps {
    rating: number; // La note à afficher, sous forme de nombre.
}

// Le composant StarRating affiche une note sous forme d'étoiles.
const StarRating: React.FC<StarRatingProps> = ({ rating }) => {
    const totalStars = 5; // Nombre total d'étoiles à afficher.
    // Calcule le nombre d'étoiles pleines.
    const fullStars = Math.floor(rating);
    // Détermine s'il faut afficher une demi-étoile.
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    // Calcule le nombre d'étoiles vides.
    const emptyStars = totalStars - fullStars - halfStar;
    
    // Rendu du composant.
    return(
        <div className="star-rating">
            {/* Affiche les étoiles pleines. */}
            {[...Array(fullStars)].map((_, i) => <FaStar key={`full-${i}`} />)}
            {/* Affiche la demi-étoile si nécessaire. */}
            {halfStar === 1 && <FaStarHalfAlt key="half" />}
            {/* Affiche les étoiles vides. */}
            {[...Array(emptyStars)].map((_, i) => <FaRegStar key={`empty-${i}`} />)}
        </div>
    );
};

// Exporte le composant StarRating.
export default StarRating;
