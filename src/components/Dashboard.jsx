import { useState } from 'react';
import CuentaInfo from './CuentaInfo';
import Transacciones from './Transacciones';
import Prestamos from './Prestamos';
import Reportes from './Reportes';

function Dashboard({ user, onLogout, onUpdateUser }) {
  const [activeSection, setActiveSection] = useState('cuenta');

  const renderSection = () => {
    switch (activeSection) {
      case 'cuenta':
        return <CuentaInfo user={user} />;
      case 'transacciones':
        return <Transacciones user={user} onUpdateUser={onUpdateUser} />;
      case 'prestamos':
        return <Prestamos user={user} onUpdateUser={onUpdateUser} />;
      case 'reportes':
        return <Reportes user={user} />;
      default:
        return <CuentaInfo user={user} />;
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1> Estebanquito - Banca en Línea</h1>
        <div className="user-info">
          <span>Bienvenido, {user.nombre}</span>
          <button onClick={onLogout} className="btn-logout">Cerrar Sesión</button>
        </div>
      </header>

      <div className="dashboard-content">
        <nav className="dashboard-nav">
          <button 
            className={activeSection === 'cuenta' ? 'active' : ''} 
            onClick={() => setActiveSection('cuenta')}
          >
             Mi Cuenta
          </button>
          <button 
            className={activeSection === 'transacciones' ? 'active' : ''} 
            onClick={() => setActiveSection('transacciones')}
          >
             Transacciones
          </button>
          <button 
            className={activeSection === 'prestamos' ? 'active' : ''} 
            onClick={() => setActiveSection('prestamos')}
          >
             Préstamos
          </button>
          <button 
            className={activeSection === 'reportes' ? 'active' : ''} 
            onClick={() => setActiveSection('reportes')}
          >
             Reportes
          </button>
        </nav>

        <main className="dashboard-main">
          {renderSection()}
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
