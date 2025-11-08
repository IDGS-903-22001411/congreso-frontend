import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import Navbar from '../components/Navbar';
import './Gafete.css';

function Gafete() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [participante, setParticipante] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mostrarReverso, setMostrarReverso] = useState(false);

  useEffect(() => {
    cargarParticipante();
  }, [id]);

  const cargarParticipante = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getParticipante(id);
      setParticipante(data);
    } catch (error) {
      console.error('Error:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleGafete = () => {
    setMostrarReverso(!mostrarReverso);
  };

  if (loading) {
    return (
      <div className="gafete-page">
        <Navbar />
        <div className="gafete-loading">
          <p>Cargando gafete...</p>
        </div>
      </div>
    );
  }

  if (error || !participante) {
    return (
      <div className="gafete-page">
        <Navbar />
        <div className="gafete-error">
          <p>{error || 'Participante no encontrado'}</p>
          <button onClick={() => navigate('/participantes')} className="btn-volver">
            Volver a Participantes
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="gafete-page">
      <Navbar />
      <div className="gafete-container">
        <button onClick={() => navigate('/participantes')} className="btn-volver">
          ← Volver a Participantes
        </button>

        <div className="gafete-wrapper">
          <div 
            className={`gafete ${mostrarReverso ? 'flip' : ''}`}
            onClick={toggleGafete}
          >
            {/* Frente del Gafete */}
            <div className="gafete-cara gafete-frente">
              <div className="gafete-header">
                <h2>Congreso TIC's 2025</h2>
                <p className="gafete-universidad">Universidad Tecnológica de León</p>
              </div>
              
              <div className="gafete-body">
                <img 
                  src={participante.avatar} 
                  alt="Avatar" 
                  className="gafete-avatar"
                />
                <h3 className="gafete-nombre">
                  {participante.nombre}
                </h3>
                <h3 className="gafete-apellidos">
                  {participante.apellidos}
                </h3>
                <p className="gafete-ocupacion">{participante.ocupacion}</p>
              </div>

              <div className="gafete-footer">
                <div className="gafete-qr">
                  <div className="qr-placeholder">
                    <span>ID: {participante.id}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Reverso del Gafete */}
            <div className="gafete-cara gafete-reverso">
              <div className="gafete-header">
                <h3>Información de Contacto</h3>
              </div>
              
              <div className="gafete-body-reverso">
                <div className="info-item">
                  <strong>Email:</strong>
                  <p>{participante.email}</p>
                </div>
                
                <div className="info-item">
                  <strong>Twitter:</strong>
                  <p>{participante.twitter}</p>
                </div>
                
                <div className="info-item">
                  <strong>Fecha de Registro:</strong>
                  <p>{new Date(participante.fechaRegistro).toLocaleDateString('es-MX', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</p>
                </div>

                <div className="info-item">
                  <strong>ID de Participante:</strong>
                  <p>#{participante.id.toString().padStart(4, '0')}</p>
                </div>
              </div>

              <div className="gafete-footer-reverso">
                <p>www.utleon.edu.mx</p>
              </div>
            </div>
          </div>
        </div>

        <p className="gafete-hint">Haz clic en el gafete para voltear</p>
      </div>
    </div>
  );
}

export default Gafete;
