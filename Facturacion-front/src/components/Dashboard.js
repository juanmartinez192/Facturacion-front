
// Importa React y los componentes de los módulos
import React from 'react';
import Clientes from './Clientes';
import Facturacion from './Facturacion';
import FacturacionGestion from './FacturacionGestion';
import Reporte from './Reporte';
import Seguridad from './Seguridad';
import Salida from './Salida';
import './Dashboard.css';

// Componente del panel principal
const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Panel de Módulos</h1>
      <div className="modules-grid">
        {/* Renderiza cada componente de módulo */}
        <Clientes />
        <Facturacion />
        <FacturacionGestion />
        <Reporte />
        <Seguridad />
        <Salida />
      </div>
    </div>
  );
};

export default Dashboard;
