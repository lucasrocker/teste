import React from 'react';
import '../App.css'; // Uses global styles

function Button({ children, onClick, variant = 'primary' }) {
  return (
    <button className={`button ${variant}`} onClick={onClick}>
      {children}
    </button>
    
  );
}

export default Button;

