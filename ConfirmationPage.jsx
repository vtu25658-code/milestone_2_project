import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Calendar, Download, QrCode } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const ConfirmationPage = () => {
  const { id } = useParams();
  const { bookings } = useAppContext();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    // Find booking
    const found = bookings.find(b => b.id === id);
    if (found) {
      setBooking(found);
    }
  }, [id, bookings]);

  if (!booking) return <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>Loading...</div>;

  return (
    <div className="container animate-fade-in" style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      padding: '4rem 0',
      minHeight: '80vh'
    }}>
      <div className="glass-panel" style={{
        width: '100%',
        maxWidth: '600px',
        padding: '0',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-glow)'
      }}>
        <div style={{ background: 'var(--primary)', padding: '2rem', textAlign: 'center' }}>
          <CheckCircle size={64} color="white" style={{ marginBottom: '1rem' }} />
          <h2 style={{ color: 'white', marginBottom: '0.5rem' }}>Booking Confirmed!</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)' }}>Your request for {booking.eventName} has been approved.</p>
        </div>

        <div style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Booking ID</p>
              <h3 style={{ fontFamily: 'monospace', letterSpacing: '2px', color: 'var(--text-main)' }}>{booking.id}</h3>
            </div>
            
            {/* Mock QR Code */}
            <div style={{ background: 'white', padding: '0.5rem', borderRadius: '8px' }}>
              <QrCode size={64} color="black" />
            </div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem' }}>
            <h4 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>Tickets</h4>
            {booking.tickets.map((t, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>{t.quantity}x {t.type}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', fontWeight: 600 }}>
              <span>Total Paid</span>
              <span style={{ color: 'var(--success)' }}>{booking.totalPaid === 0 ? 'Free' : `$${booking.totalPaid}`}</span>
            </div>
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textAlign: 'center', marginBottom: '2rem' }}>
            A confirmation email has been sent to your inbox. Please present this QR code or your ID badge upon arrival.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
            <button className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
              <Calendar size={18} /> Add to Calendar
            </button>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn btn-secondary" style={{ flex: 1, padding: '1rem' }}>
                <Download size={18} /> Download PDF
              </button>
              <Link to="/" className="btn btn-secondary" style={{ flex: 1, padding: '1rem', textAlign: 'center' }}>
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;
