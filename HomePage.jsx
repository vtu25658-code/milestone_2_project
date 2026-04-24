import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const HomePage = () => {
  const { eventData } = useAppContext();
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        padding: '4rem 0'
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <div style={{ maxWidth: '800px' }}>
            <div style={{
              display: 'inline-block',
              padding: '0.25rem 1rem',
              background: 'rgba(124, 58, 237, 0.2)',
              border: '1px solid var(--primary)',
              borderRadius: '20px',
              color: 'var(--primary)',
              fontWeight: 600,
              marginBottom: '1.5rem',
              fontSize: '0.875rem'
            }}>
              Internal Department Event
            </div>
            
            <h1 style={{ marginBottom: '1.5rem' }}>
              <span className="text-gradient">{eventData.name}</span>
            </h1>
            
            <p style={{ 
              fontSize: '1.25rem', 
              color: 'var(--text-muted)', 
              lineHeight: 1.6,
              marginBottom: '2.5rem',
              maxWidth: '600px'
            }}>
              {eventData.description}
            </p>
            
            <div style={{ 
              display: 'flex', 
              gap: '2rem', 
              marginBottom: '3rem',
              flexWrap: 'wrap'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ background: 'var(--surface)', padding: '12px', borderRadius: '50%' }}>
                  <Calendar size={24} color="var(--secondary)" />
                </div>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Date</div>
                  <div style={{ fontWeight: 600 }}>{new Date(eventData.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</div>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ background: 'var(--surface)', padding: '12px', borderRadius: '50%' }}>
                  <MapPin size={24} color="var(--primary)" />
                </div>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Location</div>
                  <div style={{ fontWeight: 600 }}>{eventData.location}</div>
                </div>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button onClick={() => navigate('/book')} className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                Book Tickets <ArrowRight size={20} />
              </button>
              <button onClick={() => navigate('/event')} className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                View Details
              </button>
            </div>
          </div>
        </div>
        
        {/* Abstract Background Elements */}
        <div style={{
          position: 'absolute',
          top: '50%',
          right: '5%',
          transform: 'translateY(-50%)',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, var(--primary) 0%, rgba(124,58,237,0) 70%)',
          opacity: 0.15,
          filter: 'blur(50px)',
          zIndex: 1,
          borderRadius: '50%'
        }}></div>
      </section>
    </div>
  );
};

export default HomePage;
