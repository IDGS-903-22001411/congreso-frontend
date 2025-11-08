import { useNavigate } from 'react-router-dom';
import './ParticipanteCard.css';

function ParticipanteCard({ participante }) {
  const navigate = useNavigate();

  const handleAvatarClick = () => {
    navigate(`/gafete/${participante.id}`);
  };

  return (
    <div className="participante-card">
      <img 
        src={participante.avatar} 
        alt={`${participante.nombre} ${participante.apellidos}`}
        className="participante-avatar"
        onClick={handleAvatarClick}
        title="Ver gafete"
      />
      <div className="participante-info">
        <h3 className="participante-nombre">
          {participante.nombre} {participante.apellidos}
        </h3>
        <p className="participante-ocupacion">{participante.ocupacion}</p>
        {participante.twitter && (
          <a 
            href={`https://twitter.com/${participante.twitter.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="participante-twitter"
            onClick={(e) => e.stopPropagation()}
          >
            {participante.twitter}
          </a>
        )}
      </div>
    </div>
  );
}

export default ParticipanteCard;
