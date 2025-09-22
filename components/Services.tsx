"use client";

import { useState, ReactElement } from "react";

interface Service {
  id: string;
  name: string;
  description: string;
  features: string[];
  price: string;
  icon: ReactElement;
  highlighted?: boolean;
}

export default function Services() {
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  const services: Service[] = [
    {
      id: "basic",
      name: "Detailing Básico",
      description: "Limpieza profesional exterior e interior",
      features: [
        "Lavado exterior completo",
        "Aspirado de interiores",
        "Limpieza de ventanas",
        "Aplicación de cera básica"
      ],
      price: "Desde $5,000 MXN",
      icon: (
        <svg style={{ width: '2rem', height: '2rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      )
    },
    {
      id: "premium",
      name: "Detailing Premium",
      description: "Tratamiento completo de lujo para tu aeronave",
      features: [
        "Todo lo del paquete Básico",
        "Pulido y encerado premium",
        "Tratamiento de cuero",
        "Descontaminación de pintura",
        "Protección cerámica 6 meses"
      ],
      price: "Desde $15,000 MXN",
      icon: (
        <svg style={{ width: '2rem', height: '2rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      highlighted: true
    },
    {
      id: "executive",
      name: "Detailing Ejecutivo",
      description: "El máximo nivel de cuidado y protección",
      features: [
        "Todo lo del paquete Premium",
        "Corrección de pintura",
        "Coating cerámico 2 años",
        "Tratamiento antimicrobiano",
        "Servicio express prioritario",
        "Reporte fotográfico detallado"
      ],
      price: "Desde $30,000 MXN",
      icon: (
        <svg style={{ width: '2rem', height: '2rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      )
    }
  ];

  return (
    <section style={{ padding: '5rem 0', backgroundColor: 'white' }}>
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 'bold',
            color: '#1A1A1A',
            marginBottom: '1rem'
          }}>
            Servicios Destacados
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: '#C0C0C0',
            maxWidth: '48rem',
            margin: '0 auto'
          }}>
            Cada aeronave merece un tratamiento único. Nuestros paquetes están diseñados
            para superar las expectativas más exigentes.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {services.map((service) => (
            <div
              key={service.id}
              style={{
                position: 'relative',
                marginTop: service.highlighted ? '-1rem' : '0'
              }}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
            >
              {service.highlighted && (
                <div style={{
                  position: 'absolute',
                  top: '-1rem',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: '#4B2D83',
                  color: 'white',
                  padding: '0.25rem 1rem',
                  borderRadius: '9999px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  zIndex: 10
                }}>
                  MÁS POPULAR
                </div>
              )}

              <div className="card-premium" style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                border: service.highlighted ? '2px solid #4B2D83' : '1px solid #e5e5e5',
                boxShadow: service.highlighted ? '0 25px 50px -12px rgb(0 0 0 / 0.25)' : undefined,
                transform: hoveredService === service.id ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'all 0.3s'
              }}>
                <div style={{
                  width: '4rem',
                  height: '4rem',
                  borderRadius: '50%',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: service.highlighted ? '#4B2D83' : '#F8F8F8',
                  color: service.highlighted ? 'white' : '#4B2D83'
                }}>
                  {service.icon}
                </div>

                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  color: '#1A1A1A',
                  marginBottom: '0.75rem'
                }}>
                  {service.name}
                </h3>

                <p style={{
                  color: '#C0C0C0',
                  marginBottom: '1.5rem'
                }}>
                  {service.description}
                </p>

                <ul style={{ marginBottom: '2rem', flexGrow: 1 }}>
                  {service.features.map((feature, index) => (
                    <li key={index} style={{ display: 'flex', alignItems: 'start', marginBottom: '0.75rem' }}>
                      <svg style={{ width: '1.25rem', height: '1.25rem', color: '#4B2D83', marginRight: '0.75rem', marginTop: '0.125rem', flexShrink: 0 }} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span style={{ color: '#1A1A1A' }}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: '1.5rem' }}>
                  <p style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: '#4B2D83',
                    marginBottom: '1rem'
                  }}>
                    {service.price}
                  </p>
                  <button
                    className={service.highlighted ? "btn-primary" : "btn-secondary"}
                    style={{ width: '100%' }}
                  >
                    Seleccionar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#C0C0C0', marginBottom: '1rem' }}>
            ¿Necesitas algo específico? Creamos paquetes personalizados
          </p>
          <button style={{
            color: '#4B2D83',
            fontWeight: '600',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
          onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
          onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
          >
            Consulta servicios adicionales →
          </button>
        </div>
      </div>
    </section>
  );
}