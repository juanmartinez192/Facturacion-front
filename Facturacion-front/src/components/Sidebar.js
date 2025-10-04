import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const menuItems = [
  { name: 'Clientes', path: '/clientes', icon: '/iconos/clientes.png' },
  { name: 'Visualización Factura', path: '/facturacion', icon: '/iconos/visualizacion_factura.png' },
  { name: 'Facturación', path: '/facturacion-gestion', icon: '/iconos/facturacion.png' },
  { name: 'Reporte', path: '/reporte', icon: '/iconos/reportes.png' },
  { name: 'Seguridad', path: '/seguridad', icon: '/iconos/seguridad.png' },
  { name: 'Salida', path: '/', icon: '/iconos/salida.png' },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        {/* Logo */}
      </div>
      <ul className="sidebar-menu">
        {menuItems.map(item => (
          <Link 
            key={item.name} 
            to={item.path} 
            className={`sidebar-menu-item ${location.pathname === item.path ? 'active' : ''}`}>
            {item.icon && <img src={item.icon} alt={item.name} className="icon" />}
            {item.name}
          </Link>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
