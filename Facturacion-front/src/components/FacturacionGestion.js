import React from 'react';
import { Link } from 'react-router-dom';
import Module from './Module';

const FacturacionGestion = () => {
  return (
    <Link to="/facturacion-gestion" style={{ textDecoration: 'none' }}>
      <Module 
        title="Facturación" 
        image="/iconos/facturacion.png"
      />
    </Link>
  );
};

export default FacturacionGestion;