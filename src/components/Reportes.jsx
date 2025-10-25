function Reportes({ user }) {
  // Obtener transacciones del localStorage
  const transacciones = JSON.parse(localStorage.getItem('transacciones') || '[]');
  
  // Calcular ingresos totales
  let ingresosTotales = 0;
  for (let i = 0; i < transacciones.length; i++) {
    if (transacciones[i].cuenta_id === user.id && transacciones[i].tipo === 'deposito') {
      ingresosTotales = ingresosTotales + transacciones[i].monto;
    }
  }

  // Calcular egresos totales
  let egresosTotales = 0;
  for (let i = 0; i < transacciones.length; i++) {
    if (transacciones[i].cuenta_id === user.id) {
      if (transacciones[i].tipo === 'retiro' || transacciones[i].tipo === 'transferencia') {
        egresosTotales = egresosTotales + transacciones[i].monto;
      }
    }
  }

  // Obtener préstamos y calcular deudas pendientes
  const prestamos = JSON.parse(localStorage.getItem('prestamos') || '[]');
  let deudasPendientes = 0;
  for (let i = 0; i < prestamos.length; i++) {
    if (prestamos[i].usuario_id === user.id) {
      deudasPendientes = deudasPendientes + prestamos[i].saldoPendiente;
    }
  }

  return (
    <div className="reportes">
      <h2>Reportes Financieros</h2>
      
      <div className="reportes-grid">
        <div className="reporte-card ingresos">
          <div className="reporte-icon"></div>
          <div className="reporte-content">
            <h3>Ingresos Totales</h3>
            <p className="reporte-amount">${ingresosTotales}</p>
            <p className="reporte-description">Depósitos</p>
          </div>
        </div>

        <div className="reporte-card egresos">
          <div className="reporte-icon"></div>
          <div className="reporte-content">
            <h3>Egresos Totales</h3>
            <p className="reporte-amount">${egresosTotales}</p>
            <p className="reporte-description">Retiros y Transferencias</p>
          </div>
        </div>

        <div className="reporte-card deudas">
          <div className="reporte-icon"></div>
          <div className="reporte-content">
            <h3>Deudas Pendientes</h3>
            <p className="reporte-amount">${deudasPendientes}</p>
            <p className="reporte-description">Préstamos</p>
          </div>
        </div>

        <div className="reporte-card balance">
          <div className="reporte-icon"></div>
          <div className="reporte-content">
            <h3>Balance Neto</h3>
            <p className="reporte-amount">${ingresosTotales - egresosTotales}</p>
            <p className="reporte-description">Ingresos - Egresos</p>
          </div>
        </div>
      </div>

      <div className="detalle-reportes">
        <div className="detalle-seccion">
          <h3>Detalle de Ingresos</h3>
          <DetalleIngresos userId={user.id} />
        </div>

        <div className="detalle-seccion">
          <h3>Detalle de Egresos</h3>
          <DetalleEgresos userId={user.id} />
        </div>

        <div className="detalle-seccion">
          <h3>Detalle de Deudas</h3>
          <DetalleDeudas userId={user.id} />
        </div>
      </div>
    </div>
  );
}

// Componente para mostrar ingresos detallados
function DetalleIngresos({ userId }) {
  const transacciones = JSON.parse(localStorage.getItem('transacciones') || '[]');
  
  // Filtrar solo depósitos de este usuario
  const ingresos = [];
  for (let i = 0; i < transacciones.length; i++) {
    if (transacciones[i].cuenta_id === userId && transacciones[i].tipo === 'deposito') {
      ingresos.push(transacciones[i]);
    }
  }

  if (ingresos.length === 0) {
    return <p className="no-data">No hay ingresos registrados</p>;
  }

  return (
    <table className="tabla-detalle">
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Monto</th>
        </tr>
      </thead>
      <tbody>
        {ingresos.map((ingreso) => (
          <tr key={ingreso.id}>
            <td>{new Date(ingreso.fecha).toLocaleDateString()}</td>
            <td className="monto-positivo">${ingreso.monto}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Componente para mostrar egresos detallados
function DetalleEgresos({ userId }) {
  const transacciones = JSON.parse(localStorage.getItem('transacciones') || '[]');
  
  // Filtrar retiros y transferencias de este usuario
  const egresos = [];
  for (let i = 0; i < transacciones.length; i++) {
    if (transacciones[i].cuenta_id === userId) {
      if (transacciones[i].tipo === 'retiro' || transacciones[i].tipo === 'transferencia') {
        egresos.push(transacciones[i]);
      }
    }
  }

  if (egresos.length === 0) {
    return <p className="no-data">No hay egresos registrados</p>;
  }

  return (
    <table className="tabla-detalle">
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Tipo</th>
          <th>Monto</th>
        </tr>
      </thead>
      <tbody>
        {egresos.map((egreso) => (
          <tr key={egreso.id}>
            <td>{new Date(egreso.fecha).toLocaleDateString()}</td>
            <td>{egreso.tipo === 'retiro' ? 'Retiro' : 'Transferencia'}</td>
            <td className="monto-negativo">${egreso.monto}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Componente para mostrar deudas detalladas
function DetalleDeudas({ userId }) {
  const prestamos = JSON.parse(localStorage.getItem('prestamos') || '[]');
  
  // Filtrar préstamos de este usuario que tengan deuda
  const deudas = [];
  for (let i = 0; i < prestamos.length; i++) {
    if (prestamos[i].usuario_id === userId && prestamos[i].saldoPendiente > 0) {
      deudas.push(prestamos[i]);
    }
  }

  if (deudas.length === 0) {
    return <p className="no-data">No hay deudas pendientes</p>;
  }

  return (
    <table className="tabla-detalle">
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Monto</th>
          <th>Plazo</th>
          <th>Deuda</th>
        </tr>
      </thead>
      <tbody>
        {deudas.map((prestamo) => (
          <tr key={prestamo.id}>
            <td>{new Date(prestamo.fecha_solicitud).toLocaleDateString()}</td>
            <td>${prestamo.monto}</td>
            <td>{prestamo.plazo} meses</td>
            <td className="monto-negativo">${prestamo.saldoPendiente}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Reportes;
