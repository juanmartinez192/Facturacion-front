import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Importa useNavigate
import './Login.css';

const Login = () => {
  const navigate = useNavigate(); // Hook para la navegación
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        alert("Inicio de sesión exitoso ✅");
        navigate('/dashboard'); // Redirige al dashboard
      } else {
        alert("Credenciales incorrectas ❌");
      }
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      alert("Error al intentar iniciar sesión. Por favor, inténtalo de nuevo más tarde.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-form-wrapper">
        <div className="login-header">
          <svg
            className="logo"
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="#007bff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 7L12 12L22 7" stroke="#007bff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 12V22" stroke="#007bff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <h1>Bienvenido a XYZW</h1>
          <p>Ingresa a tu cuenta</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Usuario</label>
            <input 
              type="email" 
              id="email" 
              placeholder="tu@email.com" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Contraseña</label>
            <input 
              type="password" 
              id="password" 
              placeholder="••••••••" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>
          <button type="submit" className="login-button">Ingresar</button>
        </form>
      </div>

      <div className="login-branding">
        {/* Aquí puedes poner la imagen de branding */}
      </div>
    </div>
  );
};

export default Login;