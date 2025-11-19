import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './Results.scss';
import StarRating from '../components/StarRating'
import artisansData from '../assets/datas.json';

// Le composant Results affiche les détails d'un artisan spécifique et un formulaire pour le contacter.
const Results = () => {
  // Récupère l'ID de l'artisan depuis l'URL.
  const { id } = useParams();
  // Trouve l'artisan correspondant dans les données JSON en utilisant l'ID.
  const artisan = artisansData.find(a => a.id == id);

  // Gère l'état des données du formulaire.
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  // Gère l'état de l'envoi du formulaire (idle, sending, success, error).
  const [status, setStatus] = useState('idle');

  // Met à jour l'état du formulaire à chaque changement dans les champs de saisie.
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  // Gère la soumission du formulaire de contact.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Empêche le rechargement de la page.
    if (!artisan) return; // Ne fait rien si aucun artisan n'est trouvé.
    setStatus('sending'); // Met à jour le statut pour indiquer l'envoi en cours.

    try {
      // Envoie les données du formulaire à une API côté serveur.
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          toEmail: artisan.email, // Ajoute l'email de l'artisan comme destinataire.
        }),
      });

      if (response.ok) {
        setStatus('success'); // Met à jour le statut en cas de succès.
        setFormData({ name: '', email: '', message: '' }); // Réinitialise le formulaire.
      } else {
        throw new Error('Failed to send email'); // Lève une erreur si la réponse n'est pas OK.
      }
    }
    catch (error) {
      console.error(error);
      setStatus('error'); // Met à jour le statut en cas d'erreur.
    }
  }

  // Affiche un message si aucun artisan n'est trouvé.
  if (!artisan) {
    return (
      <div className="results-container container py-4 text-center">
        <Link to="/search" className='btn btn-link ps-0 mb-3 text-decoration-none text-dark'>&larr; Retour à la recherche</Link>
        <h1 className="results-title">Artisan non trouvé</h1>
        <p className="text-muted">Désolé, nous n'avons pas trouvé les détails pour cet artisan.</p>
      </div>
    );
  }

  // Affiche les détails de l'artisan et le formulaire de contact.
  return (
    <div className="results-container container py-4">
      {/* En-tête de la page avec un lien de retour. */}
      <div className="row mb-4">
        <div className="col">
          <Link to="/search" className='btn btn-link ps-0 mb-3 text-decoration-none text-dark'>&larr; Retour à la recherche</Link>
          <h1 className="results-title">Artisan trouvé !</h1>
          <div className="block green" />
        </div>
      </div>

      <div className="row">
        {/* Carte affichant les informations principales de l'artisan. */}
        <div className="col-lg-6">
          <div className="card border-0 p-4 mb-4 shadow-sm">
            <div className="card-body">
              <h2 className="card-title h1 mb-2">{artisan.name}</h2>
              <p className="card-text text-muted mb-3">{artisan.specialty}</p>
              <StarRating rating={parseFloat(artisan.note)} />
              <p className="card-text mt-2"><small className="text-muted">{artisan.location}</small></p>            </div>
          </div>
        </div>

        {/* Carte affichant la description "À propos" de l'artisan. */}
        <div className="col-lg-6">
          <div className="card border-0 p-4 mb-4 shadow-sm">
            <div className="card-body">
              <h3 className="mb-3">À propos</h3>
              <p>{artisan.about}</p>
            </div>
          </div>
        </div>
      </div>
      {/* Formulaire de contact pour l'artisan. */}
      <div className="card border-0 p-4 mb-4 shadow-sm">
        <div className="card-body">
          <h3 className="mb-3">Les contacter</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Votre nom</label>
              <input type="text" className="form-control" id='name' name='name' value={formData.name} onChange={handleInputChange} required />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className='form-label'>Votre email</label>
              <input type="text" className='form-control' id='email' name='email' value={formData.email} onChange={handleInputChange} required />
            </div>
            <div className="mb-3">
              <label htmlFor="message" className='form-label'>Votre message</label>
              <textarea className='form-control' id='message' name='message' value={formData.message} onChange={handleInputChange} required></textarea>            </div>
            <button type="submit" className="btn btn-primary" disabled={status == 'sending'}>
              {status == 'sending' ? 'Envoi en cours...' : 'Envoyer'}
            </button>
          </form>
          {/* Affiche un message de succès ou d'erreur après la soumission du formulaire. */}
          {status == 'success' && <div className="alert alert-success mt-3" role="alert">Message envoyé avec succès!</div>}
          {status == 'error' && <div className="alert alert-danger mt-3" role="alert">Un erreur est survenue. Veuillez ressayer plus tard.</div>}
        </div>
      </div>

    </div>
  );
};

export default Results;
