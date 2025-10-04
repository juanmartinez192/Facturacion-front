// src/pages/ReportePage.jsx
import React, { useState } from 'react';
import './Clientes.css';
import Sidebar from '../components/Sidebar';

const demoInvoices = [
  { id: '001', total: 105.99, products: 3 },
  { id: '002', total: 58.50, products: 2 },
  { id: '003', total: 210.75, products: 5 },
];

const ReportePage = () => {
  const [from, setFrom] = useState('2024-04-01');
  const [to, setTo] = useState('2024-04-21');

  const exportCSV = () => {
    const headers = ['Factura', 'Total', 'Productos'];
    const rows = demoInvoices.map(i => [i.id, i.total.toFixed(2), i.products]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reporte_${from}_${to}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="clientes-container">
      <Sidebar />
      <main className="main-content">
        <div className="content-wrapper card">
          <h1 className="main-title">Reportes</h1>

          <h3>Reporte de ventas diarias</h3>
          <table className="report-table">
            <thead>
              <tr><th>Factura</th><th>Total</th><th>Productos</th></tr>
            </thead>
            <tbody>
              {demoInvoices.map(inv => (
                <tr key={inv.id}>
                  <td>N° {inv.id}</td>
                  <td>${inv.total.toFixed(2)}</td>
                  <td className="center">{inv.products}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Filtrar reportes</h3>
          <div className="filter-row">
            <label>Desde</label>
            <input type="date" value={from} onChange={e => setFrom(e.target.value)} />
            <label>Hasta</label>
            <input type="date" value={to} onChange={e => setTo(e.target.value)} />
          </div>

          <div className="row-buttons">
            <button className="btn btn-primary" onClick={() => window.print()}>Exportar PDF</button>
            <button className="btn" onClick={exportCSV}>Exportar CSV</button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReportePage;
