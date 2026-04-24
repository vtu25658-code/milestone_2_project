import React from 'react';
import { Users, Ticket, CheckCircle, BarChart3 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const AdminDashboard = () => {
  const { eventData, bookings } = useAppContext();

  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPaid, 0);

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.5rem' }}>Admin Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage event insights and bookings.</p>
        </div>
        <button className="btn btn-primary">Edit Event Settings</button>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(124, 58, 237, 0.2)', padding: '12px', borderRadius: '12px', color: 'var(--primary)' }}>
            <Ticket size={24} />
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Tickets Sold</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{eventData.ticketsSold} <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 400 }}>/ {eventData.totalTickets}</span></div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '12px', borderRadius: '12px', color: 'var(--success)' }}>
            <Users size={24} />
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Total Attendees (Est)</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{eventData.ticketsSold}</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(236, 72, 153, 0.2)', padding: '12px', borderRadius: '12px', color: 'var(--secondary)' }}>
            <BarChart3 size={24} />
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Total Revenue</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>${totalRevenue}</div>
          </div>
        </div>
      </div>

      {/* Recent Bookings Table */}
      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
          <h2 style={{ fontSize: '1.25rem' }}>Recent Bookings</h2>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(0,0,0,0.2)', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                <th style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>Booking ID</th>
                <th style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>Attendee</th>
                <th style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>Tickets</th>
                <th style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>Amount</th>
                <th style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No bookings yet.</td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '1rem 1.5rem', fontFamily: 'monospace', color: 'var(--text-muted)' }}>{b.id}</td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <div style={{ fontWeight: 500 }}>Internal Employee</div>
                      <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{b.details?.department || 'N/A'}</div>
                    </td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      {b.tickets.reduce((acc, t) => acc + t.quantity, 0)} Tickets
                    </td>
                    <td style={{ padding: '1rem 1.5rem' }}>{b.totalPaid === 0 ? 'Free' : `$${b.totalPaid}`}</td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <span style={{ 
                        display: 'inline-flex', alignItems: 'center', gap: '0.25rem',
                        background: 'rgba(16, 185, 129, 0.2)', color: 'var(--success)', 
                        padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 
                      }}>
                        <CheckCircle size={12} /> Confirmed
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
