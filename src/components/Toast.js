import React from 'react';
import './Toast.css';

const Toast = ({ status = 'success', title, message }) => {
  // Status ke mutabik sahi icon dikhane ke liye
  const getIcon = () => {
    switch (status) {
      case 'success': return '✓';
      case 'error': return '☉';
      case 'info': return 'ⓘ';
      default: return 'ⓘ';
    }
  };

  return (
    <div className={`custom-toast toast-${status}`}>
      <span className="toast-icon">{getIcon()}</span>
      <div className="toast-content">
        <strong className="toast-title">{title}</strong>
        {message && <p className="toast-message">{message}</p>}
      </div>
    </div>
  );
};

export default Toast;