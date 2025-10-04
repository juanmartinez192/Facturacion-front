// src/pages/FacturacionPage.jsx
import React, { useState, useMemo } from 'react';
import './Clientes.css';
import Sidebar from '../components/Sidebar';

// recibe lista de clientes de ejemplo (en app real vendría por props / contexto / api)
const demoClients = [
  { id: 1, name: 'Juan Pérez' },
  { id: 2, name: 'María Gómez' },
];

const FacturacionPage = () => {
  const [clientId, setClientId] = useState(demoClients[0].id);
  // items de ejemplo
  const items = [
    { desc: 'Producto A', qty: 1, price: 50.00 },
    { desc: 'Producto B', qty: 2, price: 27.995 },
  ];

  const subtotal = useMemo(() => items.reduce((s, it) => s + it.qty * it.price, 0), [items]);
  const total = useMemo(() => subtotal, [subtotal]); // aquí puedes añadir impuestos

  const handleExportPDF = () => {
    // solución simple: abrir dialogo de impresión -> el usuario puede guardar como PDF
    window.print();
  };

  const handleReprint = () => alert('Reimprimiendo (simulado)');
  const handleAnular = () => alert('Factura anulada (simulado)');

  return (
    <div className="clientes-container">
      <Sidebar />
      <main className="main-content">
        <div className="content-wrapper card">
          <h1 className="main-title">Módulo Visualización Factura</h1>

          <label className="label">Cliente</label>
          <select value={clientId} onChange={e => setClientId(Number(e.target.value))} className="select">
            {demoClients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>

          <div className="totals">
            <div>Subtotal</div>
            <div className="amount">${subtotal.toFixed(2)}</div>
          </div>
          <div className="totals">
            <div>Total a pagar</div>
            <div className="amount">${total.toFixed(2)}</div>
          </div>

          <div className="factura">
            <div>Factura</div>
            <div>N° 001</div>
          </div>

          <div className="row-buttons">
            <button className="btn">Anular</button>
            <button className="btn">Reimprimir</button>
            <button className="btn btn-primary" onClick={handleExportPDF}>Exportar PDF</button>
          </div>

          <div className="meta">
            <div>12/04/2024 14:32</div>
            <div>Usuario: María</div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FacturacionPage;
