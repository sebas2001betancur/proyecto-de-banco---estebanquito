function HistorialTransacciones({ userId }) {
  const transacciones = JSON.parse(localStorage.getItem('transacciones') || '[]');
  const userTransacciones = transacciones
    .filter(t => t.cuenta_id === userId)
    .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

  if (userTransacciones.length === 0) {
    return <p className="no-data">No hay transacciones registradas</p>;
  }

  return (
    <table className="tabla-transacciones">
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Tipo</th>
          <th>Monto</th>
          <th>Detalles</th>
        </tr>
      </thead>
      <tbody>
        {userTransacciones.map((transaccion) => (
          <tr key={transaccion.id}>
            <td>{new Date(transaccion.fecha).toLocaleString('es-CO')}</td>
            <td>
              {transaccion.tipo === 'deposito' && 'Depósito'}
              {transaccion.tipo === 'retiro' && 'Retiro'}
              {transaccion.tipo === 'transferencia' && 'Transferencia'}
            </td>
            <td>${transaccion.monto.toLocaleString('es-CO')}</td>
            <td>
              {transaccion.cuentaDestino ? `A: ${transaccion.cuentaDestino}` : '-'}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default HistorialTransacciones;