// Importar el componente de transacciones recientes
import TransaccionesRecientes from './TransaccionesRecientes';

function CuentaInfo({ user }) {
  return (
    <div className="cuenta-info">
      <h2>Mi Cuenta</h2>
      
      {/* Mostrar el saldo */}
      <div className="info-card">
        <div className="balance-section">
          <h3>Saldo Disponible</h3>
          <p className="balance-amount">${user.saldo}</p>
        </div>
        
        {/* Mostrar detalles del usuario */}
        <div className="details-section">
          <h3>Detalles de la Cuenta</h3>
          <div className="detail-item">
            <span className="detail-label">Titular:</span>
            <span className="detail-value">{user.nombre}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Email:</span>
            <span className="detail-value">{user.email}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Número de Cuenta:</span>
            <span className="detail-value">{user.numeroCuenta}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Tipo de Cuenta:</span>
            <span className="detail-value">{user.tipo}</span>
          </div>
        </div>
      </div>

      {/* Mostrar transacciones recientes */}
      <div className="info-card">
        <h3>Transacciones Recientes</h3>
        <TransaccionesRecientes userId={user.id} />
      </div>
    </div>
  );
}


export default CuentaInfo;
