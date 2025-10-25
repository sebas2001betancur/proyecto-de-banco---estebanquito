import { useState } from 'react';

function Register({ onRegister, onSwitchToLogin }) {
  // Estados para los campos del formulario
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [numeroCuenta, setNumeroCuenta] = useState('');
  const [tipoCuenta, setTipoCuenta] = useState('ahorros');
  const [error, setError] = useState('');

  // Función para registrar un nuevo usuario
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue
    setError('');

    // Obtener usuarios existentes del localStorage
    const users = JSON.parse(localStorage.getItem('usuarios') || '[]');
    
    // Verificar si el email ya está registrado
    let emailExiste = false;
    for (let i = 0; i < users.length; i++) {
      if (users[i].email === email) {
        emailExiste = true;
        break;
      }
    }
    
    if (emailExiste) {
      setError('Este email ya está registrado');
      return;
    }

    // Verificar si el número de cuenta ya existe
    let cuentaExiste = false;
    for (let i = 0; i < users.length; i++) {
      if (users[i].numeroCuenta === numeroCuenta) {
        cuentaExiste = true;
        break;
      }
    }
    
    if (cuentaExiste) {
      setError('Este número de cuenta ya está registrado');
      return;
    }

    // Crear el nuevo usuario
    const nuevoUsuario = {
      id: Date.now(), // Usar timestamp como ID único
      nombre: nombre,
      email: email,
      contraseña: password,
      numeroCuenta: numeroCuenta,
      tipo: tipoCuenta,
      saldo: 0 // Empieza con saldo 0
    };

    // Agregar el usuario al array y guardar
    users.push(nuevoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(users));

    // Inicializar transacciones y préstamos vacíos
    localStorage.setItem('transacciones', JSON.stringify([]));
    localStorage.setItem('prestamos', JSON.stringify([]));

    // Registrar exitosamente
    onRegister(nuevoUsuario);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Registro - Estebanquito</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre Completo:</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              placeholder="Tu nombre completo"
            />
          </div>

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
              placeholder="Crea una contraseña"
              minLength="4"
            />
          </div>

          <div className="form-group">
            <label>Número de Cuenta:</label>
            <input
              type="text"
              value={numeroCuenta}
              onChange={(e) => setNumeroCuenta(e.target.value)}
              required
              placeholder="3001234567"
              pattern="[0-9]{10}"
              title="Debe ser un número de 10 dígitos, puede ser el numero de celular"
            />
          </div>

          <div className="form-group">
            <label>Tipo de Cuenta:</label>
            <select value={tipoCuenta} onChange={(e) => setTipoCuenta(e.target.value)}>
              <option value="ahorros">Ahorros</option>
              <option value="corriente">Corriente</option>
            </select>
          </div>

          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" className="btn-primary">Registrarse</button>
        </form>
        
        <p className="auth-switch">
          ¿Ya tienes cuenta? 
          <button onClick={onSwitchToLogin} className="link-button">
            Inicia sesión aquí
          </button>
        </p>
      </div>
    </div>
  );
}

export default Register;
