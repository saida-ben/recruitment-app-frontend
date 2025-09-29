import { useEffect, useState } from 'react';
import CVCard from './CVCard';
import CVPopup from './CVPopup';

  
function CVList() {
 
  const [cvs, setCvs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [popupCv, setPopupCv] = useState(null);
  const [popupDetails, setPopupDetails] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadCvs();
  }, []);

const loadCvs = () => {
  const token = localStorage.getItem('token');
  
  fetch('http://localhost:3000/api/cvs', {
    headers: {
      'Authorization': `Bearer ${token}`,
    }
  })
  .then(res => {
    if (!res.ok) {
      if (res.status === 403) {
        setError('Accès refusé: Vous n\'avez pas les droits nécessaires');
      } else if (res.status === 401) {
        setError('Session expirée. Veuillez vous reconnecter');
      } else {
        throw new Error('Erreur de chargement des CVs');
      }
      return null;
    }
    return res.json();
  })
  .then(data => {
    if (data) {
      setCvs(data);
      setError('');
    }
  })
  .catch(err => setError(err.message || 'Impossible de charger les CVs'));
};
 const handleSearch = () => {
  const token = localStorage.getItem('token');
  
  fetch(`http://localhost:3000/api/cvs/search?term=${encodeURIComponent(searchTerm)}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    }
  })
    .then(res => {
      if(!res.ok){
        if(res.status === 401){
          setError('Non autorisé. Veuillez vous connecter');
          setCvs([]);
          return null;
        }
        throw new Error('Erreur lors de la recherche');
      }
      return res.json();
    })
    .then(data => {
      if(data){
        setCvs(data);
        setError('');
      }
    })
    .catch(() => setError('Erreur lors de la recherche.'));
};
  const openPopup = (cv) => {
    const cvId = cv.id.toLowerCase().replace(/\s+/g, '-');
    fetch(`http://localhost:3000/api/cv/${cvId}/details`)
      .then(res => res.text())
      .then(html => {
        setPopupDetails(html);
        setPopupCv(cv);
      })
      .catch(() => {
        setPopupDetails('<p>Impossible de charger les détails du CV</p>');
        setPopupCv(cv);
      });
  };

  return (
    <div>
      <h1>Catalogue des CVs</h1>

      <div className="search-container">
        <div className="search-box">
          <input value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          <button onClick={handleSearch}>Rechercher</button>
        </div>
      </div>

      {
          error && 
            <div className="error-message">
              {error} <button onClick={loadCvs}>Réessayer</button>
            </div>
      }

      <div className="cv-grid">
        {cvs.length === 0 && <p>Aucun CV trouvé</p>}
        {cvs.map(cv => (
          <CVCard key={cv.id} cv={cv} onClick={() => openPopup(cv)} />
        ))}
      </div>

      {popupCv && (
        <CVPopup
          htmlContent={popupDetails}
          cvId={popupCv.id}
          onClose={() => setPopupCv(null)}
        />
      )}
    </div>
  );
}

export default CVList;
