import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, ShieldCheck } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const BookingPage = () => {
  const { eventData, user, addBooking } = useAppContext();
  const navigate = useNavigate();
  
  const [ticketSelections, setTicketSelections] = useState(
    eventData.ticketTypes.reduce((acc, type) => {
      acc[type.id] = 0;
      return acc;
    }, {})
  );
  
  const [formData, setFormData] = useState({
    department: 'Engineering',
    dietary: 'None',
    specialReq: ''
  });

  const [isProcessing, setIsProcessing] = useState(false);

  const handleTicketChange = (id, change) => {
    setTicketSelections(prev => {
      const current = prev[id];
      const next = current + change;
      if (next < 0) return prev;
      
      const totalSelected = Object.values(prev).reduce((a, b) => a + b, 0) - current + next;
      // Max 4 tickets per person
      if (totalSelected > 4) return prev;
      // Check event availability restriction could go here
      
      return { ...prev, [id]: next };
    });
  };

  const selectedTicketsCount = Object.values(ticketSelections).reduce((a, b) => a + b, 0);
  const totalPrice = Object.entries(ticketSelections).reduce((sum, [id, qty]) => {
    const ticketDetails = eventData.ticketTypes.find(t => t.id === id);
    return sum + (ticketDetails.price * qty);
  }, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedTicketsCount === 0) {
      alert('Please select at least one ticket.');
      return;
    }

    setIsProcessing(true);
    
    // Simulate API/Payment Gateway call
    setTimeout(() => {
      const selectedTicketsList = [];
      Object.entries(ticketSelections).forEach(([id, quantity]) => {
        if (quantity > 0) {
          const type = eventData.ticketTypes.find(t => t.id === id);
          selectedTicketsList.push({ type: type.name, quantity, price: type.price });
        }
      });

      const booking = addBooking({
        eventId: eventData.id,
        eventName: eventData.name,
        details: formData,
        tickets: selectedTicketsList,
        totalPaid: totalPrice
      });

      setIsProcessing(false);
      navigate(`/confirmation/${booking.id}`);
    }, 1500);
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 0', maxWidth: '1000px' }}>
      <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Complete Your Booking</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '2rem', alignItems: 'start' }}>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Ticket Selection Window */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Select Tickets</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {eventData.ticketTypes.map(type => (
                <div key={type.id} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '1rem',
                  background: 'rgba(0,0,0,0.2)',
                  borderRadius: '12px',
                  border: ticketSelections[type.id] > 0 ? '1px solid var(--primary)' : '1px solid var(--border)'
                }}>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{type.name}</h4>
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{type.description}</span>
                    <div style={{ color: 'var(--secondary)', fontWeight: 600, marginTop: '0.5rem' }}>
                      {type.price === 0 ? 'Free' : `$${type.price}.00`}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--surface)', padding: '0.5rem', borderRadius: '8px' }}>
                    <button type="button" onClick={() => handleTicketChange(type.id, -1)} disabled={ticketSelections[type.id] === 0} style={{ 
                      background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', width: '32px', height: '32px', borderRadius: '6px', cursor: 'pointer' 
                    }}>-</button>
                    <span style={{ width: '20px', textAlign: 'center', fontWeight: 600 }}>{ticketSelections[type.id]}</span>
                    <button type="button" onClick={() => handleTicketChange(type.id, 1)} disabled={selectedTicketsCount >= 4} style={{ 
                      background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', width: '32px', height: '32px', borderRadius: '6px', cursor: 'pointer' 
                    }}>+</button>
                  </div>
                </div>
              ))}
            </div>
            {selectedTicketsCount === 4 && <p style={{ color: 'var(--secondary)', fontSize: '0.875rem', marginTop: '1rem', textAlign: 'right' }}>Maximum 4 tickets per booking.</p>}
          </div>

          {/* Attendee Information */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Attendee Information</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Full Name</label>
                <input type="text" value={user?.name || ''} readOnly style={{ opacity: 0.7, cursor: 'not-allowed' }} />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Email Address</label>
                <input type="email" value={user?.email || ''} readOnly style={{ opacity: 0.7, cursor: 'not-allowed' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Department</label>
                <select value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})}>
                  <option value="Engineering">Engineering</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                  <option value="HR">HR</option>
                  <option value="Executive">Executive</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Dietary Requirements</label>
                <select value={formData.dietary} onChange={(e) => setFormData({...formData, dietary: e.target.value})}>
                  <option value="None">None</option>
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Vegan">Vegan</option>
                  <option value="Gluten-Free">Gluten-Free</option>
                </select>
              </div>
            </div>
          </div>
        </form>

        {/* Order Summary Sidebar */}
        <div style={{ position: 'sticky', top: '100px' }}>
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>Order Summary</h3>
            
            {selectedTicketsCount === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textAlign: 'center', padding: '2rem 0' }}>No tickets selected yet.</p>
            ) : (
              <div>
                {Object.entries(ticketSelections).filter(([_, qty]) => qty > 0).map(([id, qty]) => {
                  const t = eventData.ticketTypes.find(type => type.id === id);
                  return (
                    <div key={id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-main)', fontSize: '0.95rem' }}>
                      <span>{qty}x {t.name}</span>
                      <span>{t.price === 0 ? 'Free' : `$${t.price * qty}`}</span>
                    </div>
                  );
                })}
                
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  marginTop: '1.5rem', 
                  paddingTop: '1rem', 
                  borderTop: '1px dashed rgba(255,255,255,0.2)',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: 'var(--text-main)'
                }}>
                  <span>Total</span>
                  <span>{totalPrice === 0 ? 'Free' : `$${totalPrice}`}</span>
                </div>
              </div>
            )}

            <button 
              onClick={handleSubmit} 
              disabled={selectedTicketsCount === 0 || isProcessing}
              className="btn btn-primary" 
              style={{ width: '100%', padding: '1rem', marginTop: '2rem', display: 'flex', justifyContent: 'center' }}
            >
              {isProcessing ? 'Processing Auto-Approval...' : 
                (totalPrice > 0 ? (
                 <><CreditCard size={20} /> Pay Now (Mock)</>
                ) : (
                 <><ShieldCheck size={20} /> Request Internal Ticket</>
                ))}
            </button>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '1rem' }}>
              Your data is handled securely under internal company policy.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BookingPage;
