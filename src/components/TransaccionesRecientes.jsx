function TransaccionesRecientes({ userId }) {
  const transacciones = JSON.parse(localStorage.getItem('transacciones') || '[]');
  const userTransacciones = transacciones
    .filter(t => t.cuenta_id === userId)
    .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
    .slice(0, 5);

  if (userTransacciones.length === 0) {
    return <p className="no-data">No hay transacciones recientes</p>;
  }

  return (
    <div className="transacciones-lista">
      {userTransacciones.map((transaccion) => (
        <div key={transaccion.id} className="transaccion-item">
          <div className="transaccion-tipo">
            {transaccion.tipo === 'deposito' && 'Depósito'}
            {transaccion.tipo === 'retiro' && 'Retiro'}
            {transaccion.tipo === 'transferencia' && 'Transferencia'}
          </div>
          <div className="transaccion-info">
            <span className="transaccion-monto">
              ${transaccion.monto.toLocaleString('es-CO')}
            </span>
            <span className="transaccion-fecha">
              {new Date(transaccion.fecha).toLocaleDateString('es-CO')}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TransaccionesRecientes;