"use client";

import { useState } from "react";

export default function ROI() {
  const [activeScenario, setActiveScenario] = useState<"conservative" | "realistic" | "optimistic">("realistic");

  const scenarios = {
    conservative: {
      name: "Conservador",
      aircraft: 10,
      monthly: "$150,000",
      yearly: "$1,800,000",
      growth: "+15%",
      color: "#6B7280",
      bgColor: "rgba(107, 114, 128, 0.1)"
    },
    realistic: {
      name: "Realista",
      aircraft: 25,
      monthly: "$375,000",
      yearly: "$4,500,000",
      growth: "+35%",
      color: "#4B2D83",
      bgColor: "rgba(75, 45, 131, 0.1)"
    },
    optimistic: {
      name: "Optimista",
      aircraft: 40,
      monthly: "$600,000",
      yearly: "$7,200,000",
      growth: "+60%",
      color: "#9333EA",
      bgColor: "rgba(147, 51, 234, 0.1)"
    }
  };

  const currentScenario = scenarios[activeScenario];

  return (
    <section style={{ padding: '5rem 0', background: 'linear-gradient(to bottom, white, #F8F8F8)' }}>
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 'bold',
            color: '#1A1A1A',
            marginBottom: '1rem'
          }}>
            ROI / Casos de Éxito Proyectados
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: '#C0C0C0',
            maxWidth: '48rem',
            margin: '0 auto'
          }}>
            Proyecciones basadas en datos reales del mercado y nuestra experiencia en el sector.
          </p>
        </div>

        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
            {Object.entries(scenarios).map(([key, scenario]) => (
              <button
                key={key}
                onClick={() => setActiveScenario(key as any)}
                style={{
                  padding: '0.75rem 1.5rem',
                  borderRadius: '9999px',
                  fontWeight: '600',
                  transition: 'all 0.3s',
                  cursor: 'pointer',
                  backgroundColor: activeScenario === key ? '#4B2D83' : 'white',
                  color: activeScenario === key ? 'white' : '#1A1A1A',
                  border: activeScenario === key ? 'none' : '2px solid #e5e5e5',
                  boxShadow: activeScenario === key ? '0 10px 15px -3px rgb(0 0 0 / 0.1)' : 'none'
                }}
              >
                {scenario.name}
              </button>
            ))}
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem',
            marginBottom: '3rem'
          }}>
            <div className="card-premium" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: currentScenario.color, marginBottom: '0.5rem' }}>
                {currentScenario.aircraft}
              </div>
              <p style={{ color: '#1A1A1A', fontWeight: '600' }}>Aeronaves/mes</p>
              <p style={{ color: '#C0C0C0', fontSize: '0.875rem', marginTop: '0.5rem' }}>Capacidad operativa</p>
            </div>

            <div className="card-premium" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: currentScenario.color, marginBottom: '0.5rem' }}>
                {currentScenario.monthly}
              </div>
              <p style={{ color: '#1A1A1A', fontWeight: '600' }}>Ingresos mensuales</p>
              <p style={{ color: '#C0C0C0', fontSize: '0.875rem', marginTop: '0.5rem' }}>MXN estimados</p>
            </div>

            <div className="card-premium" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: currentScenario.color, marginBottom: '0.5rem' }}>
                {currentScenario.yearly}
              </div>
              <p style={{ color: '#1A1A1A', fontWeight: '600' }}>Proyección anual</p>
              <p style={{ color: '#C0C0C0', fontSize: '0.875rem', marginTop: '0.5rem' }}>Primer año</p>
            </div>

            <div className="card-premium" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: currentScenario.color, marginBottom: '0.5rem' }}>
                {currentScenario.growth}
              </div>
              <p style={{ color: '#1A1A1A', fontWeight: '600' }}>Crecimiento</p>
              <p style={{ color: '#C0C0C0', fontSize: '0.875rem', marginTop: '0.5rem' }}>Año vs año</p>
            </div>
          </div>

          <div style={{
            backgroundColor: 'white',
            borderRadius: '1.5rem',
            boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
            padding: '2rem'
          }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1A1A1A', marginBottom: '1.5rem' }}>
              Métricas clave del negocio
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
              <div>
                <h4 style={{ fontWeight: '600', color: '#1A1A1A', marginBottom: '1rem' }}>Distribución de servicios</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ fontSize: '0.875rem', color: '#1A1A1A' }}>Detailing Básico</span>
                      <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>30%</span>
                    </div>
                    <div style={{ width: '100%', backgroundColor: '#e5e5e5', borderRadius: '9999px', height: '0.5rem' }}>
                      <div style={{ backgroundColor: '#C0C0C0', height: '0.5rem', borderRadius: '9999px', width: '30%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ fontSize: '0.875rem', color: '#1A1A1A' }}>Detailing Premium</span>
                      <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>50%</span>
                    </div>
                    <div style={{ width: '100%', backgroundColor: '#e5e5e5', borderRadius: '9999px', height: '0.5rem' }}>
                      <div style={{ backgroundColor: '#4B2D83', height: '0.5rem', borderRadius: '9999px', width: '50%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ fontSize: '0.875rem', color: '#1A1A1A' }}>Detailing Ejecutivo</span>
                      <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>20%</span>
                    </div>
                    <div style={{ width: '100%', backgroundColor: '#e5e5e5', borderRadius: '9999px', height: '0.5rem' }}>
                      <div style={{ backgroundColor: '#9333EA', height: '0.5rem', borderRadius: '9999px', width: '20%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 style={{ fontWeight: '600', color: '#1A1A1A', marginBottom: '1rem' }}>KPIs operativos</h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#C0C0C0' }}>Ticket promedio:</span>
                    <span style={{ fontWeight: '600', color: '#1A1A1A' }}>$15,000 MXN</span>
                  </li>
                  <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#C0C0C0' }}>Tiempo promedio servicio:</span>
                    <span style={{ fontWeight: '600', color: '#1A1A1A' }}>6 horas</span>
                  </li>
                  <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#C0C0C0' }}>Tasa de retención:</span>
                    <span style={{ fontWeight: '600', color: '#1A1A1A' }}>85%</span>
                  </li>
                  <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#C0C0C0' }}>NPS (Net Promoter Score):</span>
                    <span style={{ fontWeight: '600', color: '#1A1A1A' }}>+72</span>
                  </li>
                </ul>
              </div>
            </div>

            <div style={{
              marginTop: '2rem',
              padding: '1.5rem',
              background: 'linear-gradient(to right, rgba(75, 45, 131, 0.05), rgba(147, 51, 234, 0.05))',
              borderRadius: '1rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ color: '#1A1A1A', fontWeight: '600', marginBottom: '0.5rem' }}>
                    Punto de equilibrio estimado
                  </p>
                  <p style={{ color: '#C0C0C0' }}>
                    Con inversión inicial mínima y operación optimizada
                  </p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#4B2D83' }}>3-4</p>
                  <p style={{ color: '#C0C0C0' }}>meses</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{
            marginTop: '3rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem'
          }}>
            <div style={{ textAlign: 'center' }}>
              <svg style={{ width: '4rem', height: '4rem', color: '#4B2D83', margin: '0 auto 1rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <h4 style={{ fontWeight: 'bold', color: '#1A1A1A', marginBottom: '0.5rem' }}>Equipo escalable</h4>
              <p style={{ color: '#C0C0C0', fontSize: '0.875rem' }}>
                Modelo operativo que crece con la demanda
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <svg style={{ width: '4rem', height: '4rem', color: '#4B2D83', margin: '0 auto 1rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <h4 style={{ fontWeight: 'bold', color: '#1A1A1A', marginBottom: '0.5rem' }}>Métricas en tiempo real</h4>
              <p style={{ color: '#C0C0C0', fontSize: '0.875rem' }}>
                Dashboard completo para toma de decisiones
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <svg style={{ width: '4rem', height: '4rem', color: '#4B2D83', margin: '0 auto 1rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              <h4 style={{ fontWeight: 'bold', color: '#1A1A1A', marginBottom: '0.5rem' }}>Crecimiento sostenible</h4>
              <p style={{ color: '#C0C0C0', fontSize: '0.875rem' }}>
                Modelo probado con expansión controlada
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}