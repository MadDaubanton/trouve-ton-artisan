import React, { useState, useEffect } from 'react';
import { useNavigate } from'react-router-dom';
import artisansData from '../assets/datas.json';
import type { Artisan } from '../data/artisans';
import StarRating from '../components/StarRating';
import './Search.scss';
import { useSearchParams } from 'react-router-dom';


const Search = () => {
  const [searchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const navigate = useNavigate();
  const [filteredArtisans, setFilteredArtisans] = useState<Artisan[]>(artisansData);

  useEffect(() => {
    const results = artisansData.filter(artisan => {
      const term = (searchTerm || '').toLowerCase();
      if (!term) return true;
      return (
        artisan.name.toLowerCase().includes(term) ||
        artisan.specialty.toLowerCase().includes(term) ||
        artisan.location.toLowerCase().includes(term) ||
        artisan.category.toLowerCase().includes(term)
      );
    });
    setFilteredArtisans(results);
  }, [searchTerm])
  
  const handleCardClick = (id: string) => {
    navigate('/results/' + id);
  };

  return (
    <div className="search-container py-4">
      <div className="row justify-content-between align-items-center mb-5">
        <div className="col-md-auto">
          <h1 className="search-title">Rechercher un·e artisan·e</h1>
          <div className="block red" />
        </div>
        <div className="col-md-5">
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="Nom, spécialité, lieu..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="row g-4">
        {filteredArtisans.length > 0 ? (
          filteredArtisans.map(artisan => (
            <div key={artisan.id} className='col-sm-6 col-md-4 col-lg-3'>
              <div className="card h-100 artisan-card" onClick={() => handleCardClick(artisan.id)}>
                <div className="card-body d-flex flex-column">
                  <h5 className='card-title artisan-name'>{artisan.name}</h5>
                  <h6 className='card-subtitle mb-2 text-muted'>{artisan.specialty}</h6>
                  <p className="card-text artisan-location">{artisan.location}</p>
                  <div className="mt-auto">
                    <StarRating rating={parseFloat(artisan.note)} />
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12">
            <p className="text-center text-muted fs-4 mt-5">Aucun résultat trouvé.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
