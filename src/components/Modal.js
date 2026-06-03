import React, { useState } from 'react'; // state handle karne ke liye useState import kiya
import './Modal.css';

const Modal = () => {
  // Modal ki state ab isi file ke andar handle ho rahi hai
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Agar isOpen false hai, toh sirf 'Open Modal Window' ka button dikhega */}
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          style={{
            background: '#3182ce',
            color: '#ffffff',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer'
          }}
        >
          Open Modal Window
        </button>
      ) : (
        /* Agar isOpen true hai, toh button hide ho jayega aur yeh modal preview box dikhega */
        <div className="custom-modal-overlay">
          <div className="custom-modal-box">
            
            {/* Header: Title aur blue outline wala close button */}
            <div className="custom-modal-header">
              <h4 className="custom-modal-title">Delete item?</h4>
              <button className="custom-modal-close-wrapper" onClick={() => setIsOpen(false)}>
                &times;
              </button>
            </div>

            {/* Body Text */}
            <div className="custom-modal-body">
              This action cannot be undone. Are you sure you want to delete this item?
            </div>

            {/* Footer Buttons */}
            <div className="custom-modal-footer">
              <button className="modal-btn-cancel" onClick={() => setIsOpen(false)}>Cancel</button>
              <button className="modal-btn-delete" onClick={() => { alert("Item Deleted!"); setIsOpen(false); }}>Delete</button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Modal;