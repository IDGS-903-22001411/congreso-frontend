import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import Navbar from '../components/Navbar';
import './Registro.css';

function Registro() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    email: '',
    twitter: '',
    ocupacion: '',
    avatar: '',
    aceptaTerminos: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.aceptaTerminos) {
      alert('Debes aceptar los términos y condiciones');
      return;
    }

    try {
      setLoading(true);
      
      // Preparar datos para enviar
      const participanteData = {
        nombre: formData.nombre,
        apellidos: formData.apellidos,
        email: formData.email,
        twitter: formData.twitter || '@usuario',
        ocupacion: formData.ocupacion || 'Participante',
        avatar: formData.avatar || `https://i.pravatar.cc/150?u=${formData.email}`,
      };

      await api.registrarParticipante(participanteData);
      
      alert('¡Participante registrado exitosamente!');
      navigate('/participantes');
    } catch (error) {
      alert(error.message || 'Error al registrar el participante');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="registro-page">
      <Navbar />
      <div className="registro-container">
        <h1>Registro de Participante</h1>
        <p className="registro-subtitle">Complete el formulario para registrarse en el Congreso TIC's</p>
        
        <form onSubmit={handleSubmit} className="registro-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nombre">Nombre *</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                placeholder="Ingrese su nombre"
              />
            </div>

            <div className="form-group">
              <label htmlFor="apellidos">Apellidos *</label>
              <input
                type="text"
                id="apellidos"
                name="apellidos"
                value={formData.apellidos}
                onChange={handleChange}
                required
                placeholder="Ingrese sus apellidos"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="correo@ejemplo.com"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="twitter">Usuario en Twitter</label>
              <input
                type="text"
                id="twitter"
                name="twitter"
                value={formData.twitter}
                onChange={handleChange}
                placeholder="@usuario"
              />
            </div>

            <div className="form-group">
              <label htmlFor="ocupacion">Ocupación</label>
              <input
                type="text"
                id="ocupacion"
                name="ocupacion"
                value={formData.ocupacion}
                onChange={handleChange}
                placeholder="Desarrollador, Estudiante, etc."
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="avatar">Avatar (URL)</label>
            <input
              type="url"
              id="avatar"
              name="avatar"
              value={formData.avatar}
              onChange={handleChange}
              placeholder="https://ejemplo.com/imagen.jpg"
            />
            <small>Si no proporciona una URL, se generará un avatar automáticamente</small>
          </div>

          <div className="form-group-checkbox">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="aceptaTerminos"
                checked={formData.aceptaTerminos}
                onChange={handleChange}
              />
              <span>Acepto los términos y condiciones del Congreso TIC's *</span>
            </label>
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              className="btn-submit"
              disabled={loading}
            >
              {loading ? 'Guardando...' : 'Guardar'}
            </button>
            <button 
              type="button" 
              onClick={() => navigate('/participantes')}
              className="btn-cancel"
              disabled={loading}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Registro;
