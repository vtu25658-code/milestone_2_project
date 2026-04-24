import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Users, CheckCircle, Info } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const EventDetailsPage = () => {
  const { eventData } = useAppContext();
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const eventDate = new Date(eventData.date).getTime();
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = eventDate - now;
      
      if (distance < 0) {
        clearInterval(timer);
        return;
      }
      
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [eventData.date]);

  const availabilityPercentage = (eventData.ticketsAvailable / eventData.totalTickets) * 100;
  
  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 0', maxWidth: '900px' }}>
      
      {/* Header Image / Graphic */}
      <div style={{
        width: '100%',
        height: '300px',
        background: 'linear-gradient(135deg, var(--surface) 0%, var(--background) 100%)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)',
        marginBottom: '3rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', opacity: 0.1, transform: 'scale(2)' }}>
          <Clock size={400} color="var(--primary)" />
        </div>
        <h1 style={{ position: 'relative', zIndex: 1, textAlign: 'center', margin: '0 2rem' }}>
          {eventData.name}
        </h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        
        {/* Main Details */}
        <div>
          <h2 style={{ marginBottom: '1.5rem', color: 'var(--text-main)' }}>About the Event</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '1.1rem', marginBottom: '2rem' }}>
            {eventData.description}
          </p>

          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Info size={20} color="var(--primary)" /> Event Agenda
          </h3>
          <ul style={{ color: 'var(--text-muted)', lineHeight: 1.8, listStyle: 'none', padding: 0 }}>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}><strong>09:00 AM</strong> - Check-in & Breakfast</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}><strong>10:00 AM</strong> - Keynote Speech</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}><strong>12:30 PM</strong> - Networking Lunch</li>
            <li style={{ padding: '0.5rem 0' }}><strong>02:00 PM</strong> - Breakout Sessions</li>
          </ul>
        </div>

        {/* Sidebar Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Countdown Window */}
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Countdown to Event</h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
              {[
                { label: 'Days', value: timeLeft.days },
                { label: 'Hours', value: timeLeft.hours },
                { label: 'Mins', value: timeLeft.minutes },
                { label: 'Secs', value: timeLeft.seconds }
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ 
                    background: 'rgba(0,0,0,0.3)', 
                    width: '60px', height: '60px', 
                    borderRadius: '12px', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.5rem', fontWeight: 700,
                    color: 'var(--primary)',
                    border: '1px solid var(--border)'
                  }}>
                    {item.value.toString().padStart(2, '0')}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Ticket Info */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Users size={20} color="var(--secondary)" /> Availability
              </h3>
              <span style={{ 
                background: availabilityPercentage < 10 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                color: availabilityPercentage < 10 ? 'var(--danger)' : 'var(--success)',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '0.875rem',
                fontWeight: 600
              }}>
                {availabilityPercentage < 10 ? 'Selling Fast' : 'Available'}
              </span>
            </div>
            
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <span>{eventData.ticketsSold} Sold</span>
                <span>{eventData.ticketsAvailable} Left</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(0,0,0,0.3)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ 
                  height: '100%', 
                  width: `${(eventData.ticketsSold / eventData.totalTickets) * 100}%`,
                  background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
                  borderRadius: '4px'
                }}></div>
              </div>
            </div>

            <button onClick={() => navigate('/book')} className="btn btn-primary" style={{ width: '100%', padding: '1rem', marginTop: '1rem' }}>
              <CheckCircle size={20} /> Secure Your Spot
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EventDetailsPage;
