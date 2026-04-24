import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      background: 'var(--surface)',
      borderTop: '1px solid var(--border)',
      padding: '3rem 0',
      marginTop: 'auto'
    }}>
      <div className="container" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
        textAlign: 'center'
      }}>
        <h3 style={{ color: 'var(--text-main)', fontSize: '1.5rem', letterSpacing: '1px' }}>NexusTickets</h3>
        <p style={{ color: 'var(--text-muted)', maxWidth: '500px' }}>
          Your premium gateway for internal department events. Secure your spot, manage bookings, and experience seamless entry.
        </p>
        <div style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: '0.875rem', marginTop: '1rem' }}>
          &copy; {new Date().getFullYear()} Nexus Innovators. All rights reserved. Built with React.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
