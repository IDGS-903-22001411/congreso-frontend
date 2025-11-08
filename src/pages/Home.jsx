import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="home-logo-container">
          <img 
            src="/logo-congreso.png" 
            alt="Logo Congreso TIC's" 
            className="home-logo"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        </div>
        <h1 className="home-title">Congreso de Tecnologías de la Información</h1>
        <h2 className="home-subtitle">Universidad Tecnológica de León</h2>
        <p className="home-description">
          Únete al evento tecnológico más importante del año
        </p>
        <button 
          className="home-btn-entrar"
          onClick={() => navigate('/participantes')}
        >
          Entrar
        </button>
      </div>
    </div>
  );
}

export default Home;
