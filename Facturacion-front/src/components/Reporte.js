import React from 'react';
import { Link } from 'react-router-dom';
import Module from './Module';

const Reporte = () => {
  return (
    <Link to="/reporte" style={{ textDecoration: 'none' }}>
      <Module 
        title="Reporte" 
        image="/iconos/reportes.png"
      />
    </Link>
  );
};

export default Reporte;