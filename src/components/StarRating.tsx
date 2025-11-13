import React from 'react';
import { FaStar,  FaRegStar, FaStarHalfAlt } from 'react-icons/fa'

interface StarRatingProps {
    rating: number;
}

const StarRating: React.FC<StarRatingProps> = ({ rating }) => {
    const totalStars = 5;
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = totalStars - fullStars - halfStar;
    
    return(
        <div className="star-rating">
            {[...Array(fullStars)].map((_, i) => <FaStar key={'full-${i}'} />)}
            {halfStar == 1 && <FaStarHalfAlt key="half" />}
            {[...Array(emptyStars)].map((_, i) => <FaRegStar key={'empty-${i}'} />)}
        </div>
    );
};

export default StarRating;

