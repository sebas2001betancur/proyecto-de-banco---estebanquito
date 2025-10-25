import { useState } from 'react';

function Login({ onLogin, onSwitchToRegister }) {
  // Estados para el formulario
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Función para iniciar sesión
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue
    setError('');

    // Obtener usuarios guardados en localStorage
    const users = JSON.parse(localStorage.getItem('usuarios') || '[]');
    
    // Buscar si existe un usuario con ese email y contraseña
    let usuarioEncontrado = null;
    for (let i = 0; i < users.length; i++) {
      if (users[i].email === email && users[i].contraseña === password) {
        usuarioEncontrado = users[i];
        break;
      }
    }
    
    // Si se encontró el usuario, iniciar sesión
    if (usuarioEncontrado) {
      onLogin(usuarioEncontrado);
    } else {
      setError('Email o contraseña incorrectos');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Iniciar Sesión - Estebanquito</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="tucorreo@ejemplo.com"
            />
          </div>
          
          <div className="form-group">
            <label>Contraseña:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Tu contraseña"
            />
          </div>

          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" className="btn-primary">Iniciar Sesión</button>
        </form>
        
        <p className="auth-switch">
          ¿No tienes cuenta? 
          <button onClick={onSwitchToRegister} className="link-button">
            Regístrate aquí
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;
