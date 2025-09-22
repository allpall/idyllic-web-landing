"use client";

import { useState } from "react";

export default function BookingSystem() {
  const [selectedModel, setSelectedModel] = useState("");
  const [location, setLocation] = useState("");

  const aircraftModels = [
    "Cessna Citation Series",
    "Gulfstream G Series",
    "Bombardier Global",
    "Dassault Falcon",
    "Embraer Phenom/Legacy",
    "Boeing Business Jet",
    "Airbus Corporate Jet",
    "Otro modelo"
  ];

  return (
    <section style={{ padding: '5rem 0', background: 'linear-gradient(to bottom, #F8F8F8, white)' }}>
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 'bold',
            color: '#1A1A1A',
            marginBottom: '1rem'
          }}>
            Sistema de Reservas Inteligente
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: '#C0C0C0',
            maxWidth: '48rem',
            margin: '0 auto'
          }}>
            Cotización instantánea basada en modelo, ubicación y urgencia.
            Transparencia total en precios y disponibilidad.
          </p>
        </div>

        <div style={{ maxWidth: '64rem', margin: '0 auto' }}>
          <div className="card-premium">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1A1A1A' }}>
                  Cotiza en segundos
                </h3>

                <div>
                  <label style={{ display: 'block', color: '#1A1A1A', fontWeight: '600', marginBottom: '0.5rem' }}>
                    Modelo de aeronave
                  </label>
                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '1px solid #e5e5e5',
                      borderRadius: '0.5rem',
                      backgroundColor: 'white',
                      color: '#1A1A1A',
                      fontSize: '1rem',
                      cursor: 'pointer',
                      outline: 'none'
                    }}
                  >
                    <option value="">Selecciona tu modelo</option>
                    {aircraftModels.map((model) => (
                      <option key={model} value={model}>{model}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', color: '#1A1A1A', fontWeight: '600', marginBottom: '0.5rem' }}>
                    Ubicación / Hangar
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Ej: AICM, Toluca, Monterrey"
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '1px solid #e5e5e5',
                      borderRadius: '0.5rem',
                      backgroundColor: 'white',
                      color: '#1A1A1A',
                      fontSize: '1rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', color: '#1A1A1A', fontWeight: '600', marginBottom: '0.5rem' }}>
                    Urgencia del servicio
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
                    <button style={{
                      padding: '0.75rem',
                      border: '2px solid #e5e5e5',
                      borderRadius: '0.5rem',
                      backgroundColor: 'white',
                      color: '#1A1A1A',
                      fontSize: '0.875rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s'
                    }}>
                      Normal (48h)
                    </button>
                    <button style={{
                      padding: '0.75rem',
                      border: '2px solid #4B2D83',
                      borderRadius: '0.5rem',
                      backgroundColor: 'rgba(75, 45, 131, 0.1)',
                      color: '#4B2D83',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s'
                    }}>
                      Express (24h)
                    </button>
                    <button style={{
                      padding: '0.75rem',
                      border: '2px solid #e5e5e5',
                      borderRadius: '0.5rem',
                      backgroundColor: 'white',
                      color: '#1A1A1A',
                      fontSize: '0.875rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s'
                    }}>
                      Urgente (8h)
                    </button>
                  </div>
                </div>

                <button className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                  Obtener cotización instantánea
                </button>
              </div>

              <div style={{
                background: 'linear-gradient(135deg, rgba(75, 45, 131, 0.05), rgba(147, 51, 234, 0.05))',
                borderRadius: '1rem',
                padding: '2rem'
              }}>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1A1A1A', marginBottom: '1.5rem' }}>
                  Ventajas del sistema
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'start' }}>
                    <svg style={{ width: '1.5rem', height: '1.5rem', color: '#4B2D83', marginRight: '0.75rem', marginTop: '0.25rem', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <div>
                      <p style={{ fontWeight: '600', color: '#1A1A1A' }}>Cotización instantánea</p>
                      <p style={{ color: '#C0C0C0', fontSize: '0.875rem' }}>Precio final sin sorpresas</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'start' }}>
                    <svg style={{ width: '1.5rem', height: '1.5rem', color: '#4B2D83', marginRight: '0.75rem', marginTop: '0.25rem', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p style={{ fontWeight: '600', color: '#1A1A1A' }}>Disponibilidad real</p>
                      <p style={{ color: '#C0C0C0', fontSize: '0.875rem' }}>Agenda actualizada en tiempo real</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'start' }}>
                    <svg style={{ width: '1.5rem', height: '1.5rem', color: '#4B2D83', marginRight: '0.75rem', marginTop: '0.25rem', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <div>
                      <p style={{ fontWeight: '600', color: '#1A1A1A' }}>Historial completo</p>
                      <p style={{ color: '#C0C0C0', fontSize: '0.875rem' }}>Todos tus servicios registrados</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'start' }}>
                    <svg style={{ width: '1.5rem', height: '1.5rem', color: '#4B2D83', marginRight: '0.75rem', marginTop: '0.25rem', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p style={{ fontWeight: '600', color: '#1A1A1A' }}>Reservas recurrentes</p>
                      <p style={{ color: '#C0C0C0', fontSize: '0.875rem' }}>Programa tu mantenimiento</p>
                    </div>
                  </div>
                </div>

                <div style={{
                  marginTop: '2rem',
                  padding: '1rem',
                  backgroundColor: 'rgba(75, 45, 131, 0.1)',
                  borderRadius: '0.5rem'
                }}>
                  <p style={{ textAlign: 'center', color: '#1A1A1A', fontWeight: '600' }}>
                    Centro de Control Operativo
                  </p>
                  <p style={{ textAlign: 'center', color: '#C0C0C0', fontSize: '0.75rem', marginTop: '0.5rem' }}>
                    Seguimiento en tiempo real de tu servicio
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <p style={{ color: '#C0C0C0', marginBottom: '1rem' }}>
              Notificaciones automáticas por WhatsApp, Email o SMS
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', color: '#C0C0C0' }}>
                <svg style={{ width: '1.25rem', height: '1.25rem', marginRight: '0.5rem' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                WhatsApp
              </span>
              <span style={{ display: 'flex', alignItems: 'center', color: '#C0C0C0' }}>
                <svg style={{ width: '1.25rem', height: '1.25rem', marginRight: '0.5rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email
              </span>
              <span style={{ display: 'flex', alignItems: 'center', color: '#C0C0C0' }}>
                <svg style={{ width: '1.25rem', height: '1.25rem', marginRight: '0.5rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                SMS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}