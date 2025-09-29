function CVCard({ cv, onClick }) {
  return (
    <div className="cv-card" onClick={onClick}>
      <div className="cv-preview">
        <div className="cv-preview-header">

          <img src={`http://localhost:3000${cv.profile.photo}`} className="cv-preview-photo" alt="Profil" />
          <div>
            <h3 className="cv-preview-name">{cv.profile.firstName} {cv.profile.lastName}</h3>
          </div>
        </div>
        <p className="cv-preview-summary">
          {cv.profile.professionalSummary?.substring(0, 500)}...
        </p>
      </div>
    </div>
  );
}

export default CVCard;
