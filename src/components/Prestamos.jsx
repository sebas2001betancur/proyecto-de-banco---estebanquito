import { useState } from 'react';

function Prestamos({ user, onUpdateUser }) {
  // Estados para el formulario de préstamo
  const [monto, setMonto] = useState('');
  const [plazo, setPlazo] = useState('12');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  // Función para solicitar el préstamo
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue
    
    setMensaje('');
    setError('');

    // Convertir el monto a número
    const montoNumero = parseFloat(monto);
    
    if (montoNumero <= 0) {
      setError('El monto debe ser mayor a 0');
      return;
    }

    // Obtener datos del localStorage
    const prestamos = JSON.parse(localStorage.getItem('prestamos') || '[]');
    const users = JSON.parse(localStorage.getItem('usuarios') || '[]');
    
    // Buscar el usuario actual
    let miPosicion = -1;
    for (let i = 0; i < users.length; i++) {
      if (users[i].id === user.id) {
        miPosicion = i;
        break;
      }
    }

    if (miPosicion === -1) {
      setError('Error al encontrar usuario');
      return;
    }

    // Crear el nuevo préstamo
    const nuevoPrestamo = {
      id: Date.now(),
      usuario_id: user.id,
      monto: montoNumero,
      plazo: parseInt(plazo),
      estado: 'aprobado',
      fecha_solicitud: new Date().toISOString(),
      saldoPendiente: montoNumero
    };

    // Guardar el préstamo
    prestamos.push(nuevoPrestamo);
    localStorage.setItem('prestamos', JSON.stringify(prestamos));

    // Agregar el dinero del préstamo al saldo del usuario
    users[miPosicion].saldo = users[miPosicion].saldo + montoNumero;
    localStorage.setItem('usuarios', JSON.stringify(users));

    // Registrar como transacción de depósito
    const transacciones = JSON.parse(localStorage.getItem('transacciones') || '[]');
    const nuevaTransaccion = {
      id: Date.now(),
      cuenta_id: user.id,
      tipo: 'deposito',
      monto: montoNumero,
      fecha: new Date().toISOString()
    };
    transacciones.push(nuevaTransaccion);
    localStorage.setItem('transacciones', JSON.stringify(transacciones));

    // Actualizar el usuario en la aplicación
    onUpdateUser(users[miPosicion]);

    setMensaje('¡Préstamo aprobado! El dinero ha sido depositado en tu cuenta');
    setMonto('');
  };

  // Lo que se muestra en pantalla
  return (
    <div className="prestamos">
      <h2>Solicitar Préstamo</h2>
      
      {/* Mostrar saldo actual */}
      <div className="saldo-actual">
        <h3>Tu Saldo Actual</h3>
        <p className="balance-amount">${user.saldo}</p>
      </div>
      
      {/* Formulario de préstamo */}
      <form onSubmit={handleSubmit} className="prestamo-form">
        <div className="form-group">
          <label>Monto del Préstamo:</label>
          <input
            type="number"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Plazo (meses):</label>
          <select value={plazo} onChange={(e) => setPlazo(e.target.value)}>
            <option value="6">6 meses</option>
            <option value="12">12 meses</option>
            <option value="24">24 meses</option>
            <option value="36">36 meses</option>
          </select>
        </div>

        {/* Mostrar info del préstamo si hay monto */}
        {monto && (
          <div className="prestamo-info">
            <p>Cuota mensual estimada: ${Math.round(monto / plazo)}</p>
            <p className="info-text">El préstamo se aprueba automáticamente</p>
          </div>
        )}

        {/* Mensajes */}
        {mensaje && <div className="success-message">{mensaje}</div>}
        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="btn-primary">Solicitar Préstamo</button>
      </form>

      {/* Lista de préstamos */}
      <div className="historial-prestamos">
        <h3>Mis Préstamos</h3>
        <ListaPrestamos userId={user.id} />
      </div>
    </div>
  );
}

// Componente para mostrar la lista de préstamos
function ListaPrestamos({ userId }) {
  // Obtener préstamos del localStorage
  const prestamos = JSON.parse(localStorage.getItem('prestamos') || '[]');
  
  // Filtrar solo los préstamos de este usuario
  const misPrestamos = [];
  for (let i = 0; i < prestamos.length; i++) {
    if (prestamos[i].usuario_id === userId) {
      misPrestamos.push(prestamos[i]);
    }
  }

  // Si no tiene préstamos, mostrar mensaje
  if (misPrestamos.length === 0) {
    return <p className="no-data">No tienes préstamos registrados</p>;
  }

  // Calcular deuda total
  let totalDeuda = 0;
  for (let i = 0; i < misPrestamos.length; i++) {
    totalDeuda = totalDeuda + misPrestamos[i].saldoPendiente;
  }

  return (
    <div>
      {/* Mostrar deuda total */}
      <div className="total-deuda">
        <h4>Deuda Total Pendiente</h4>
        <p className="deuda-amount">${totalDeuda}</p>
      </div>

      {/* Tabla de préstamos */}
      <table className="tabla-prestamos">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Monto</th>
            <th>Plazo</th>
            <th>Estado</th>
            <th>Deuda</th>
          </tr>
        </thead>
        <tbody>
          {misPrestamos.map((prestamo) => (
            <tr key={prestamo.id}>
              <td>{new Date(prestamo.fecha_solicitud).toLocaleDateString()}</td>
              <td>${prestamo.monto}</td>
              <td>{prestamo.plazo} meses</td>
              <td>
                <span className="estado-badge">Aprobado</span>
              </td>
              <td>${prestamo.saldoPendiente}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Prestamos;
