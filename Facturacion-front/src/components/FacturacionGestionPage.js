import React from 'react';
import Sidebar from './Sidebar';
import './Clientes.css'; // Reutilizamos estilos

const FacturacionGestionPage = () => {
  return (
    <div className="clientes-container">
      <Sidebar />
      <main className="main-content">
        <div className="content-wrapper card">
          <h1 className="main-title">Módulo Facturación</h1>
          <p>Aquí va el contenido del nuevo módulo de gestión de facturación.</p>
          {/* Agrega aquí los componentes específicos para la gestión de facturación */}
        </div>
      </main>
    </div>
  );
};

export default FacturacionGestionPage;