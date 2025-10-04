// src/pages/SeguridadPage.jsx
import React, { useState, useEffect } from 'react';
import './Clientes.css';
import Sidebar from '../components/Sidebar';

const initialChecks = {
  auth: true,
  hash: true,
  logout: false,
  criticalLogs: true,
  auditLog: false,
};

const SeguridadPage = () => {
  const [checks, setChecks] = useState(() => {
    try {
      const saved = localStorage.getItem('seguridad-checks');
      return saved ? JSON.parse(saved) : initialChecks;
    } catch {
      return initialChecks;
    }
  });

  useEffect(() => {
    localStorage.setItem('seguridad-checks', JSON.stringify(checks));
  }, [checks]);

  const toggle = key => setChecks(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="clientes-container">
      <Sidebar />
      <main className="main-content">
        <div className="content-wrapper card security-card">
          <h1 className="main-title">Módulo de Seguridad</h1>

          <div className="checklist">
            <label className="check"><input type="checkbox" checked={checks.auth} onChange={() => toggle('auth')} /> Autenticación de usuario, contraseña</label>
            <label className="check"><input type="checkbox" checked={checks.hash} onChange={() => toggle('hash')} /> Gestión segura de contraseñas (hash seguro)</label>
            <label className="check"><input type="checkbox" checked={checks.logout} onChange={() => toggle('logout')} /> Cerrar sesión de manera manual y automático</label>
            <label className="check"><input type="checkbox" checked={checks.criticalLogs} onChange={() => toggle('criticalLogs')} /> Registro de operaciones críticas</label>
            <label className="check"><input type="checkbox" checked={checks.auditLog} onChange={() => toggle('auditLog')} /> Registro auditoría</label>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SeguridadPage;
