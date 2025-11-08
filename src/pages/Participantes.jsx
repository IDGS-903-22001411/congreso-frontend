import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import ParticipanteCard from '../components/ParticipanteCard';
import Navbar from '../components/Navbar';
import './Participantes.css';

function Participantes() {
  const [participantes, setParticipantes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const navigate = useNavigate();

  useEffect(() => {
    cargarParticipantes();
  }, [searchParams]);

  const cargarParticipantes = async () => {
    try {
      setLoading(true);
      setError(null);
      const query = searchParams.get('search') || '';
      const data = await api.getParticipantes(query);
      setParticipantes(data);
    } catch (error) {
      console.error('Error:', error);
      setError('Error al cargar los participantes. Verifica que el servidor esté en ejecución.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setSearchParams({ search: searchTerm.trim() });
    } else {
      setSearchParams({});
    }
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setSearchParams({});
  };

  return (
    <div className="participantes-page">
      <Navbar />
      <div className="participantes-container">
        <div className="participantes-header">
          <h1>Participantes del Congreso</h1>
          <button 
            className="btn-registro"
            onClick={() => navigate('/registro')}
          >
            + Nuevo Participante
          </button>
        </div>

        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Buscar participante por nombre, apellidos, ocupación..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="btn-search">
            Buscar
          </button>
          {searchParams.get('search') && (
            <button 
              type="button" 
              onClick={handleClearSearch}
              className="btn-clear"
            >
              Limpiar
            </button>
          )}
        </form>

        {searchParams.get('search') && (
          <p className="search-info">
            Resultados para: <strong>"{searchParams.get('search')}"</strong>
          </p>
        )}

        {loading ? (
          <div className="loading">
            <p>Cargando participantes...</p>
          </div>
        ) : error ? (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={cargarParticipantes} className="btn-retry">
              Reintentar
            </button>
          </div>
        ) : (
          <div className="participantes-grid">
            {participantes.length > 0 ? (
              participantes.map((participante) => (
                <ParticipanteCard 
                  key={participante.id} 
                  participante={participante} 
                />
              ))
            ) : (
              <div className="no-results">
                <p>No se encontraron participantes</p>
                {searchParams.get('search') && (
                  <button onClick={handleClearSearch} className="btn-show-all">
                    Mostrar todos
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Participantes;
