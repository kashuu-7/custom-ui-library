import React from 'react';
import './Badge.css';

const Badge = ({ type = 'info', children }) => {
  // Boss ki photo ke mutabik har type ke sath alag icon/symbol aayega
  const getIcon = () => {
    switch (type) {
      case 'info': return 'ⓘ';
      case 'success': return '🗹';
      case 'warning': return '⚠';
      case 'error': return '☉';
      default: return 'ⓘ';
    }
  };

  return (
    <span className={`custom-badge badge-${type}`}>
      <span className="badge-icon">{getIcon()}</span>
      {children}
    </span>
  );
};

export default Badge;