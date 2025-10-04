import React from 'react';
import { Link } from 'react-router-dom';
import Module from './Module';

const Facturacion = () => {
  return (
    <Link to="/facturacion" style={{ textDecoration: 'none' }}>
      <Module 
        title="Visualización Factura" 
        image="/iconos/visualizacion_factura.png"
      />
    </Link>
  );
};

export default Facturacion;