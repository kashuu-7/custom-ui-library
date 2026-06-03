import React from 'react';
import './Button.css';

const Button = ({ variant = 'primary', size = 'medium', isLoading, children, ...props }) => {
  return (
    <button 
      className={`custom-btn btn-${variant} btn-${size} ${isLoading ? 'btn-loading' : ''}`}
      disabled={isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="spinner-container">
          <span className="btn-spinner"></span> Loading...
        </span>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;