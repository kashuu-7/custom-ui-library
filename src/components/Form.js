import React from 'react';
import './Form.css';

const FormInputs = () => {
  return (
    <div className="form-inputs-row">
      
      {/* --- Username Input Field --- */}
      <div className="input-field-group">
        <label className="field-label">Username</label>
        <input type="text" className="field-input" placeholder="e.g. kashan_Ali"/>
      </div>

      {/* --- Role Dropdown Selection --- */}
      <div className="input-field-group">
        <label className="field-label">Role</label>
        <div className="select-wrapper">
          <select className="field-select" defaultValue="developer">
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
            <option value="manager">Manager</option>
          </select>
          {/* Image wala down arrow icon button ke andar */}
          <span className="select-arrow">↓</span>
        </div>
      </div>

    </div>
  );
};

export default FormInputs;