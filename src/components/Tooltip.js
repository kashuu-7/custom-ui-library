import React, { useState } from 'react';
import './Tooltip.css';

const Tooltip = () => {
  // Dono tooltips ke liye alag-alag hover state handle karne ke liye
  const [showFirst, setShowFirst] = useState(false);
  const [showSecond, setShowSecond] = useState(false);

  return (
    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
      
      {/* --- Pehla Tooltip (Hover me) --- */}
      <div 
        className="tooltip-wrapper"
        onMouseEnter={() => setShowFirst(true)}
        onMouseLeave={() => setShowFirst(false)}
      >
        {/* Yahan humne custom style ka button lagaya hai */}
        <button style={{ 
          background: '#ffffff', 
          border: '1px solid #cbd5e1', 
          padding: '8px 16px', 
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '14px',
          color: '#1a202c'
        }}>
          Hover me ⓘ
        </button>
        {showFirst && <div className="tooltip-box">This is a helpful tooltip!</div>}
      </div>

      {/* --- Dusra Tooltip (Deprecated) --- */}
      <div 
        className="tooltip-wrapper"
        onMouseEnter={() => setShowSecond(true)}
        onMouseLeave={() => setShowSecond(false)}
      >
        {/* Yahan humne warning badge ka style lagaya hai */}
        <span style={{ 
          background: '#fef3c7', 
          color: '#b45309', 
          padding: '6px 12px', 
          borderRadius: '4px', 
          fontSize: '13px', 
          fontWeight: '500',
          cursor: 'pointer' 
        }}>
          Deprecated ⚠️
        </span>
        {showSecond && <div className="tooltip-box">This feature is deprecated.</div>}
      </div>

    </div>
  );
};

export default Tooltip;