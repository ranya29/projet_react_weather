// src/pages/NotFound.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="not-found-page" style={{ textAlign: 'center', padding: '50px' }}>
      <h1>404 - Oups !</h1>
      <h2>Page Non Trouvée</h2>
      <p>Désolé, l'URL que vous avez demandée n'existe pas.</p>
      <Link to="/" style={{ color: '#4facfe', textDecoration: 'none', fontWeight: 'bold' }}>
        Retourner à la page d'accueil
      </Link>
    </div>
  );
};

export default NotFound;