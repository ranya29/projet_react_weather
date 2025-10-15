// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Pour les styles globaux (body, etc.)
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom'; 

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* BrowserRouter enveloppe l'application entière pour le routage */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();