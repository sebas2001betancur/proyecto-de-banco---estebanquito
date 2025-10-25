import { useState } from 'react';
import HistorialTransacciones from './HistorialTransacciones';

function Transacciones({ user, onUpdateUser }) {
  // Estados para el formulario (lo que aprendimos con useState)
  const [tipoTransaccion, setTipoTransaccion] = useState('deposito');
  const [monto, setMonto] = useState('');
  const [cuentaDestino, setCuentaDestino] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  // Función que se ejecuta al enviar el formulario
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue
    
    // Limpiar mensajes anteriores
    setMensaje('');
    setError('');

    // Convertir el monto de texto a número
    const montoNumero = parseFloat(monto);
    
    // Validar que el monto sea mayor a 0
    if (montoNumero <= 0) {
      setError('El monto debe ser mayor a 0');
      return;
    }

    // Obtener todos los usuarios del localStorage
    const users = JSON.parse(localStorage.getItem('usuarios') || '[]');
    
    // Buscar el índice del usuario actual en el array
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

    // Variable para saber si la transacción fue exitosa
    let exito = false;

    // DEPÓSITO: agregar dinero a la cuenta
    if (tipoTransaccion === 'deposito') {
      users[miPosicion].saldo = users[miPosicion].saldo + montoNumero;
      exito = true;
      setMensaje('Depósito exitoso de $' + montoNumero);
    } 
    // RETIRO: quitar dinero de la cuenta
    else if (tipoTransaccion === 'retiro') {
      // Validar que haya suficiente saldo
      if (users[miPosicion].saldo < montoNumero) {
        setError('Saldo insuficiente');
        return;
      }
      users[miPosicion].saldo = users[miPosicion].saldo - montoNumero;
      exito = true;
      setMensaje('Retiro exitoso de $' + montoNumero);
    } 
    // TRANSFERENCIA: enviar dinero a otra cuenta
    else if (tipoTransaccion === 'transferencia') {
      // Validar que haya suficiente saldo
      if (users[miPosicion].saldo < montoNumero) {
        setError('Saldo insuficiente');
        return;
      }
      
      // Buscar la cuenta destino
      let posicionDestino = -1;
      for (let i = 0; i < users.length; i++) {
        if (users[i].numeroCuenta === cuentaDestino) {
          posicionDestino = i;
          break;
        }
      }
      
      if (posicionDestino === -1) {
        setError('Cuenta destino no encontrada');
        return;
      }
      
      if (posicionDestino === miPosicion) {
        setError('No puedes transferir a tu propia cuenta');
        return;
      }

      // Restar del usuario actual y sumar al destino
      users[miPosicion].saldo = users[miPosicion].saldo - montoNumero;
      users[posicionDestino].saldo = users[posicionDestino].saldo + montoNumero;
      exito = true;
      setMensaje('Transferencia exitosa de $' + montoNumero);
    }

    // Si todo salió bien, guardar los cambios
    if (exito) {
      // Guardar usuarios actualizados en localStorage
      localStorage.setItem('usuarios', JSON.stringify(users));
      
      // Registrar la transacción en el historial
      const transacciones = JSON.parse(localStorage.getItem('transacciones') || '[]');
      const nuevaTransaccion = {
        id: Date.now(),
        cuenta_id: user.id,
        tipo: tipoTransaccion,
        monto: montoNumero,
        fecha: new Date().toISOString()
      };
      transacciones.push(nuevaTransaccion);
      localStorage.setItem('transacciones', JSON.stringify(transacciones));

      // Actualizar el usuario en la aplicación
      onUpdateUser(users[miPosicion]);
      
      // Limpiar el formulario
      setMonto('');
      setCuentaDestino('');
    }
  };

  // Lo que se muestra en pantalla
  return (
    <div className="transacciones">
      <h2>Realizar Transacción</h2>
      
      {/* Mostrar el saldo actual */}
      <div className="saldo-actual">
        <h3>Tu Saldo Actual</h3>
        <p className="balance-amount">${user.saldo}</p>
      </div>
      
      {/* Formulario para hacer transacciones */}
      <form onSubmit={handleSubmit} className="transaccion-form">
        <div className="form-group">
          <label>Tipo de Transacción:</label>
          <select 
            value={tipoTransaccion} 
            onChange={(e) => setTipoTransaccion(e.target.value)}
          >
            <option value="deposito">Depósito</option>
            <option value="retiro">Retiro</option>
            <option value="transferencia">Transferencia</option>
          </select>
        </div>

        <div className="form-group">
          <label>Monto:</label>
          <input
            type="number"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            required
          />
        </div>

        {/* Solo mostrar cuenta destino si es transferencia */}
        {tipoTransaccion === 'transferencia' && (
          <div className="form-group">
            <label>Cuenta Destino (Número de Cuenta):</label>
            <input
              type="text"
              value={cuentaDestino}
              onChange={(e) => setCuentaDestino(e.target.value)}
              required
            />
          </div>
        )}

        {/* Mostrar mensajes de éxito o error */}
        {mensaje && <div className="success-message">{mensaje}</div>}
        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="btn-primary">
          Realizar Transacción
        </button>
      </form>

      {/* Mostrar historial de transacciones */}
      <div className="historial-completo">
        <h3>Historial de Transacciones</h3>
        <HistorialTransacciones userId={user.id} />
      </div>
    </div>
  );
}


export default Transacciones;
