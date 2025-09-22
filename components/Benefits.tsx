"use client";

export default function Benefits() {
  const benefits = [
    {
      icon: (
        <svg style={{ width: '3rem', height: '3rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: "Asistente Virtual IA 24/7",
      description: "Chatbot inteligente que responde dudas instantáneamente y escala a atención humana cuando es necesario.",
      features: ["Respuestas inmediatas", "Múltiples idiomas", "Escalamiento inteligente"]
    },
    {
      icon: (
        <svg style={{ width: '3rem', height: '3rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      title: "Reservas Recurrentes",
      description: "Programa el mantenimiento de tu flota con anticipación. Sistema automático de recordatorios y confirmaciones.",
      features: ["Programación flexible", "Recordatorios automáticos", "Descuentos por frecuencia"]
    },
    {
      icon: (
        <svg style={{ width: '3rem', height: '3rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      ),
      title: "Personalización Total",
      description: "Cada aeronave es única. Creamos protocolos específicos para tu modelo y necesidades particulares.",
      features: ["Protocolos a medida", "Productos específicos", "Historial detallado"]
    },
    {
      icon: (
        <svg style={{ width: '3rem', height: '3rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Experiencia Digital Premium",
      description: "Plataforma intuitiva diseñada para la excelencia. Gestiona todo desde tu dispositivo favorito.",
      features: ["Panel personalizado", "App móvil nativa", "Reportes en tiempo real"]
    },
    {
      icon: (
        <svg style={{ width: '3rem', height: '3rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "Garantía de Satisfacción",
      description: "100% de satisfacción garantizada. Si no estás completamente satisfecho, repetimos el servicio sin costo.",
      features: ["Garantía total", "Re-servicio gratuito", "Seguimiento post-servicio"]
    },
    {
      icon: (
        <svg style={{ width: '3rem', height: '3rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Programa de Lealtad",
      description: "Acumula puntos con cada servicio. Canjea por upgrades, servicios adicionales o descuentos exclusivos.",
      features: ["Puntos acumulables", "Beneficios exclusivos", "Status VIP"]
    }
  ];

  return (
    <section style={{ padding: '6rem 0', backgroundColor: 'white' }}>
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 'bold',
            color: '#1A1A1A',
            marginBottom: '1rem'
          }}>
            Beneficios Premium
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: '#C0C0C0',
            maxWidth: '48rem',
            margin: '0 auto'
          }}>
            Más que un servicio, una experiencia completa diseñada para superar expectativas.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2.5rem',
          marginBottom: '5rem'
        }}>
          {benefits.map((benefit, index) => (
            <div key={index} style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="card-premium" style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                padding: '2rem',
                transition: 'all 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#4B2D83';
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
              >
                <div style={{
                  color: '#4B2D83',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center'
                }}>
                  {benefit.icon}
                </div>

                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: 'bold',
                  color: '#1A1A1A',
                  marginBottom: '0.75rem'
                }}>
                  {benefit.title}
                </h3>

                <p style={{
                  color: '#C0C0C0',
                  marginBottom: '1.5rem',
                  fontSize: '0.95rem',
                  lineHeight: '1.5'
                }}>
                  {benefit.description}
                </p>

                <ul style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  marginTop: 'auto'
                }}>
                  {benefit.features.map((feature, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'center' }}>
                      <svg style={{
                        width: '1rem',
                        height: '1rem',
                        color: '#4B2D83',
                        marginRight: '0.5rem',
                        flexShrink: 0
                      }} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span style={{ color: '#1A1A1A', fontSize: '0.875rem' }}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div style={{
          background: 'linear-gradient(to right, #4B2D83, #9333ea)',
          borderRadius: '1.5rem',
          padding: '4rem 3rem',
          textAlign: 'center',
          color: 'white',
          marginTop: '5rem'
        }}>
          <h3 style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            marginBottom: '1.5rem'
          }}>
            Únete a la excelencia aeronáutica
          </h3>
          <p style={{
            fontSize: '1.125rem',
            marginBottom: '2rem',
            maxWidth: '40rem',
            margin: '0 auto 2rem'
          }}>
            Descubre por qué las aerolíneas más prestigiosas confían en nosotros
            para mantener su flota impecable.
          </p>
          <button style={{
            backgroundColor: 'white',
            color: '#4B2D83',
            padding: '1rem 2rem',
            borderRadius: '9999px',
            fontWeight: '600',
            fontSize: '1rem',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0 20px 25px -5px rgb(0 0 0 / 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = 'none';
          }}
          >
            Comienza tu experiencia premium
          </button>
        </div>
      </div>
    </section>
  );
}