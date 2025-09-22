"use client";

import { useState, useEffect } from "react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(to bottom, #F8F8F8, white)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative blobs */}
      <div style={{
        position: 'absolute',
        top: '5rem',
        left: '5rem',
        width: '18rem',
        height: '18rem',
        backgroundColor: 'rgba(75, 45, 131, 0.1)',
        borderRadius: '50%',
        filter: 'blur(60px)'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '5rem',
        right: '5rem',
        width: '24rem',
        height: '24rem',
        backgroundColor: 'rgba(147, 51, 234, 0.1)',
        borderRadius: '50%',
        filter: 'blur(60px)'
      }}></div>

      <div className="section-container" style={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
        <div style={{
          transition: 'all 1s',
          transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
          opacity: isVisible ? 1 : 0
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
            <div style={{
              width: '8rem',
              height: '8rem',
              backgroundColor: '#4B2D83',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              animation: 'pulse 2s infinite'
            }}>
              <svg
                style={{ width: '5rem', height: '5rem', color: 'white', animation: 'spin 20s linear infinite' }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6l4 2"
                />
                <circle cx="12" cy="12" r="3" fill="currentColor" />
              </svg>
            </div>
          </div>

          {/* Title */}
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            fontWeight: 'bold',
            color: '#1A1A1A',
            marginBottom: '1rem',
            fontFamily: 'Poppins, sans-serif'
          }}>
            Idyllic Aviation
            <span style={{ display: 'block', color: '#4B2D83', marginTop: '0.5rem' }}>Detailing</span>
          </h1>

          {/* Slogan */}
          <p style={{
            fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
            color: '#C0C0C0',
            marginBottom: '3rem',
            fontStyle: 'italic',
            fontWeight: '300'
          }}>
            Excellence Above the Clouds
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'center' }}>
              <button className="btn-primary" style={{ fontSize: '1.125rem' }}>
                Reserva tu servicio
              </button>
              <button className="btn-secondary" style={{ fontSize: '1.125rem' }}>
                Cotiza en segundos
              </button>
            </div>
          </div>

          {/* Stats */}
          <div style={{
            marginTop: '4rem',
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            flexWrap: 'wrap'
          }}>
            <div style={{ textAlign: 'center', minWidth: '100px' }}>
              <p style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#4B2D83' }}>100+</p>
              <p style={{ color: '#C0C0C0' }}>Aeronaves Atendidas</p>
            </div>
            <div style={{ textAlign: 'center', minWidth: '100px' }}>
              <p style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#4B2D83' }}>24/7</p>
              <p style={{ color: '#C0C0C0' }}>Disponibilidad</p>
            </div>
            <div style={{ textAlign: 'center', minWidth: '100px' }}>
              <p style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#4B2D83' }}>5★</p>
              <p style={{ color: '#C0C0C0' }}>Satisfacción</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
      `}</style>
    </section>
  );
}