function CVPopup({ htmlContent, cvId, onClose }) {
  return (
    <div className="cv-popup active" onClick={(e) => e.target.classList.contains('cv-popup') && onClose()}>
      <div className="cv-popup-content">
        <div className="cv-popup-actions">
          <button onClick={() => window.location.href = `http://localhost:3000/download/${cvId}`} title="Télécharger le CV">
            Télécharger
          </button>
          <button onClick={onClose} title="Fermer">×</button>
        </div>
        <div dangerouslySetInnerHTML={{ __html: htmlContent }}></div>
      </div>
    </div>
  );
}

export default CVPopup;
