import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import ClientesPage from './components/ClientesPage';
import FacturacionPage from './components/FacturacionPage';
import Login from './Login'; // Asumo que tienes una página de Login

import ReportePage from './components/ReportePage';

import SeguridadPage from './components/SeguridadPage';

import FacturacionGestionPage from './components/FacturacionGestionPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/clientes" element={<ClientesPage />} />
        <Route path="/facturacion" element={<FacturacionPage />} />
        <Route path="/reporte" element={<ReportePage />} />
        <Route path="/seguridad" element={<SeguridadPage />} />
        <Route path="/facturacion-gestion" element={<FacturacionGestionPage />} />
        {/* Aquí puedes agregar las rutas para los otros módulos */}
      </Routes>
    </Router>
  );
}

export default App;
