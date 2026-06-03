import React, {useState} from 'react';
import Button from './components/Button';
import Badge from './components/Badge';
import Toast from './components/Toast';
import Modal from './components/Modal';
import Tabs from './components/Tabs';
import Accordian from './components/Accordian';
import Tooltip from './components/Tooltip';
import Form from './components/Form';

function App() {
  // Modal ko kholne aur band karne ke liye state
  const [isModalOpen, setIsModalOpen] = useState(false);

  const headingStyle = {
    margin: '26px 0 16px',
    color: '#4a5568',
    fontSize: '14px',
    letterSpacing: '1px',
    fontWeight: 'bold'
  };
  const myTabs = [
    { label: 'Overview', content: 'Project Overview - main metrics and recent updates appear here.' },
    { label: 'Settings', content: 'Settings Content: Modify your profile settings, configure system preferences, and update passwords.' },
    { label: 'Activity', content: 'Activity Content: Track your recent logs, system events, and team actions performed lately.' }
  ];

  return (
    <div style={{ padding: '40px', backgroundColor: '#f9f9f9', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <h3 style={{margin:'0 0 16px', color: '#4a5568', fontSize: '14px', letterSpacing: '1px', fontWeight: 'bold'}}>BUTTONS</h3>
      
      <div style={{ display: 'flex', gap: '12px',flexWrap:'wrap', alignItems: 'center' }}>
        <Button variant="primary">✓ Primary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">🗑 Danger</Button>
        <Button variant="primary" size="small">Small</Button>
        <Button variant="primary" isLoading={true}></Button>
      </div>

      {/* --- BADGES SECTION (Naya Code) --- */}
      <h3 style={headingStyle}>BADGES</h3>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <Badge type="info">Info</Badge>
        <Badge type="success">Success</Badge>
        <Badge type="warning">Warning</Badge>
        <Badge type="error">Error</Badge>
      </div>
      
      {/* --- TOAST NOTIFICATIONS SECTION --- */}
      <h3 style={headingStyle}>TOAST NOTIFICATIONS</h3>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems:'flex-start'}}>
        <Toast status="success" title="Saved!" message="Your changes were saved." />
        <Toast status="error" title="Error" message="Something went wrong." />
        <Toast status="info" title="Update available." />
      </div>

      {/* --- MODAL SECTION (Bilkul clean single tag) --- */}
      <h3 style={headingStyle}>MODAL</h3>
      <Modal />

      {/* --- TABS SECTION (Naya Code) --- */}
      <h3 style={headingStyle}>TABS</h3>
      <Tabs tabsData={myTabs} />

      <h3 style={headingStyle}>ACCORDION</h3>
      <Accordian/>

      {/* Return ke andar Accordian ke niche bas itna likhna hai: */}
      <h3 style={headingStyle}>TOOLTIP</h3>
      <Tooltip />

      {/* --- FORM INPUTS SECTION (Aakhri Step) --- */}
      <h3 style={headingStyle}>FORM INPUTS</h3>
      <Form />

    </div>
  );
}

export default App;