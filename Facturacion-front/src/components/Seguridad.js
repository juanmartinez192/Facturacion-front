import React from 'react';
import { Link } from 'react-router-dom';
import Module from './Module';

const Seguridad = () => {
  return (
    <Link to="/seguridad" style={{ textDecoration: 'none' }}>
      <Module 
        title="Seguridad" 
        image="/iconos/seguridad.png"
      />
    </Link>
  );
};

export default Seguridad;