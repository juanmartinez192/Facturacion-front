import React from 'react';
import { Link } from 'react-router-dom';
import Module from './Module';

const Clientes = () => {
  return (
    <Link to="/clientes" style={{ textDecoration: 'none' }}>
      <Module 
        title="Clientes" 
        image="/iconos/clientes.png"
      />
    </Link>
  );
};

export default Clientes;
