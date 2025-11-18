import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './Results.scss';
import StarRating from '../components/StarRating'
import artisansData from '../assets/datas.json';

const Results = () => {
  const { id } = useParams();
  const artisan = artisansData.find(a => a.id == id);

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!artisan) return;
    setStatus('sending');

    try {
const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          toEmail: artisan.email,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Failed to send email');
      }
    }
    catch (error) {

      console.error(error)
      setStatus('error')
    }
  }

  if (!artisan) {
    return (
      <div className="results-container container py-4 text-center">
        <Link to="/search" className='btn btn-link ps-0 mb-3 text-decoration-none text-dark'>&larr; Retour à la recherche</Link>
        <h1 className="results-title">Artisan non trouvé</h1>
        <p className="text-muted">Désolé, nous n'avons pas trouvé les détails pour cet artisan.</p>
      </div>
    );
  }

  return (
    <div className="results-container container py-4">
      <div className="row mb-4">
        <div className="col">
          <Link to="/search" className='btn btn-link ps-0 mb-3 text-decoration-none text-dark'>&larr; Retour à la recherche</Link>
          <h1 className="results-title">Artisan trouvé !</h1>
          <div className="block green" />
        </div>
      </div>

      <div className="row">
        <div className="col-lg-8">
          <div className="card border-0 p-4 mb-4 shadow-sm">
            <div className="card-body">
              <h2 className="card-title h1 mb-2">{artisan.name}</h2>
              <p className="card-text text-muted mb-3">{artisan.specialty}</p>
              <StarRating rating={parseFloat(artisan.note)} />
              <p className="card-text mt-2"><small className="text-muted">{artisan.location}</small></p>            </div>
          </div>
        </div>

        <div className="card border-0 p-4 mb-4 shadow-sm">
          <div className="card-body">
            <h3 className="mb-3">À propos</h3>
            <p>{artisan.about}</p>
          </div>
        </div>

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
                <input type="text" className='form-control' id='message' name='message' value={formData.message} onChange={handleInputChange} required />
              </div>
              <button type="submit" className="btn btn-primary" disabled={status == 'sending'}>
                {status == 'sending' ? 'Envoi en cours...' : 'Envoyer'}
              </button>
            </form>
            {status == 'success' && <div className="alert alert-success mt-3">Message envoyé avec succès!</div>}
            {status == 'error' && <div className="alert alert-danger mt-3">Un erreur est survenue. Veuillez ressayer plus tard.</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
