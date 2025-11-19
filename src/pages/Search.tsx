import { useState, useEffect } from 'react';
import { useNavigate } from'react-router-dom';
import artisansData from '../assets/datas.json';
import type { Artisan } from '../data/artisans';
import StarRating from '../components/StarRating';
import './Search.scss';
import { useSearchParams } from 'react-router-dom';


// Le composant Search permet aux utilisateurs de rechercher des artisans et d'afficher les résultats.
const Search = () => {
  // Récupère les paramètres de recherche de l'URL pour initialiser le champ de recherche.
  const [searchParams] = useSearchParams();

  // Gère l'état du terme de recherche saisi par l'utilisateur.
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  // Hook pour la navigation programmatique.
  const navigate = useNavigate();
  // Gère l'état de la liste des artisans filtrés à afficher.
  const [filteredArtisans, setFilteredArtisans] = useState<Artisan[]>(artisansData);

  // Effet pour filtrer les artisans à chaque fois que le terme de recherche change.
  useEffect(() => {
    const results = artisansData.filter(artisan => {
      const term = (searchTerm || '').toLowerCase();
      if (!term) return true; // Si aucun terme, affiche tous les artisans.
      // Retourne vrai si le terme de recherche est inclus dans le nom, la spécialité, la localisation ou la catégorie de l'artisan.
      return (
        artisan.name.toLowerCase().includes(term) ||
        artisan.specialty.toLowerCase().includes(term) ||
        artisan.location.toLowerCase().includes(term) ||
        artisan.category.toLowerCase().includes(term)
      );
    });
    setFilteredArtisans(results);
  }, [searchTerm])
  
  // Navigue vers la page de détails de l'artisan lorsqu'une carte est cliquée.
  const handleCardClick = (id: string) => {
    navigate('/results/' + id);
  };

  // Rendu du composant de recherche.
  return (
    <div className="container py-4">
      {/* Section contenant le titre et le champ de recherche. */}
      <div className="row justify-content-between align-items-center mb-5">
        <div className="col-md-auto">
          <h1 className="search-title">Rechercher un·e artisan·e</h1>
          <div className="block red" />
        </div>
        <div className="col-md-5">
          <label htmlFor="artisan-search" className="visually-hidden">
            Rechercher un artisan par nom, spécialité, ou lieu
          </label>
          <input
            type="text"
            id="artisan-search"
            className="form-control form-control-lg"
            placeholder="Nom, spécialité, lieu..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div aria-live="polite" role="status" className="visually-hidden">
        {filteredArtisans.length > 0
          ? `${filteredArtisans.length} artisans trouvés.`
          : "Aucun artisan trouvé."}
      </div>

      {/* Grille affichant les résultats de la recherche. */}
      <div className="row g-4">
        {filteredArtisans.length > 0 ? (
          // Si des artisans correspondent, les mapper et afficher une carte pour chacun.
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
          // Si aucun résultat, afficher un message.
          <div className="col-12">
            <p className="text-center text-muted fs-4 mt-5">Aucun résultat trouvé.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
