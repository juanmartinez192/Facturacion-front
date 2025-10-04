import React from 'react';
import { useNavigate } from 'react-router-dom';
import Module from './Module';

const Salida = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Aquí se podría agregar lógica de limpieza de sesión en el futuro
    // (ej. limpiar localStorage, etc.)
    navigate('/'); // Redirige al usuario a la página de login
  };

  return (
    <div onClick={handleLogout} style={{ textDecoration: 'none', cursor: 'pointer' }}>
      <Module 
        title="Salida" 
        image="/iconos/salida.png"
      />
    </div>
  );
};

export default Salida;