import React from 'react';
import '../styles/NotFound.css';

const NotFound = ({ onBack }) => {
  return (
    <div className="not-found">
      <h2>Page Not Found</h2>
      <p>The page you're looking for doesn't exist.</p>
      <button onClick={onBack}>Go Home</button>
    </div>
  );
};

export default NotFound;