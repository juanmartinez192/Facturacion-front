// Componente reutilizable para cada módulo
import React from 'react';
import './Module.css';

const Module = ({ title, image }) => {
  return (
    <div className="module-card">
      <img src={image} alt={`Icono de ${title}`} className="module-image" />
      <h3 className="module-title">{title}</h3>
    </div>
  );
};

export default Module;
