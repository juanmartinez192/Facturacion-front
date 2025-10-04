// src/pages/ClientesPage.jsx
import React, { useState, useMemo } from 'react';
import './Clientes.css';
import Sidebar from '../components/Sidebar';

const initialClients = [
  { id: 1, name: 'Juan Pérez', phone: '555-1234', email: 'juan.perez@example.com' },
  { id: 2, name: 'María Gómez', phone: '555-5678', email: 'maria.gomez@example.com' },
  { id: 3, name: 'Pedro Rodríguez', phone: '555-9999', email: 'pedro.rodriguez@example.com' },
];

const ClientesPage = () => {
  const [clients, setClients] = useState(initialClients);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ id: null, name: '', phone: '', email: '' });

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return clients;
    return clients.filter(c => c.name.toLowerCase().includes(term) || (c.email||'').toLowerCase().includes(term));
  }, [clients, search]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = () => {
    if (!form.name) return alert('Nombre requerido');
    if (form.id) {
      setClients(clients.map(c => (c.id === form.id ? { ...c, ...form } : c)));
    } else {
      const nextId = Math.max(0, ...clients.map(c => c.id)) + 1;
      setClients([...clients, { ...form, id: nextId }]);
    }
    setForm({ id: null, name: '', phone: '', email: '' });
  };

  const handleSelect = client => setForm({ ...client });

  const handleDelete = id => {
    if (!window.confirm('Eliminar cliente?')) return;
    setClients(clients.filter(c => c.id !== id));
    if (form.id === id) setForm({ id: null, name: '', phone: '', email: ''});
  };

  return (
    <div className="clientes-container">
      <Sidebar />
      <main className="main-content">
        <div className="content-wrapper card">
          <h1 className="main-title">Módulo Cliente</h1>

          <input
            type="text"
            placeholder="Buscar"
            className="search-bar"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <div className="search-row">
            <h3>Buscar</h3>
            <button className="btn btn-primary" onClick={() => setForm({ id: null, name: '', phone: '', email: '' })}>
              Registrar
            </button>
          </div>

          <div className="form-row">
            <input name="name" value={form.name} onChange={handleChange} placeholder="Nombre" />
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="Teléfono" />
            <input name="email" value={form.email} onChange={handleChange} placeholder="Correo" />
          </div>

          <div className="table-wrapper">
            <table className="client-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>ID</th>
                  <th>Teléfono</th>
                  <th>Correo</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => (
                  <tr key={c.id} onClick={() => handleSelect(c)}>
                    <td>{c.name}</td>
                    <td className="center">{c.id}</td>
                    <td>{c.phone}</td>
                    <td>{c.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="actions">
            <button className="btn" onClick={handleRegister}>{form.id ? 'Actualizar' : 'Registrar'}</button>
            <button
              className="btn btn-danger"
              onClick={() => form.id && handleDelete(form.id)}
            >
              Eliminar
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ClientesPage;
