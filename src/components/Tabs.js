import React, { useState } from 'react';
import './Tabs.css';

const Tabs = ({ tabsData }) => {
  // Pehle tab ko default active rakhne ke liye index status set kiya
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="tabs-wrapper">
      {/* Tab Buttons Unit */}
      <div className="tabs-header">
        {tabsData.map((tab, index) => (
          <button
            key={index}
            className={`tab-btn ${index === activeIndex ? 'tab-active' : ''}`}
            onClick={() => setActiveIndex(index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Active Content Panel */}
      <div className="tabs-content">
        {tabsData[activeIndex] && tabsData[activeIndex].content}
      </div>
    </div>
  );
};

export default Tabs;