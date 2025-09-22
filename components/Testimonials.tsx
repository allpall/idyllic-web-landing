"use client";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Carlos Mendoza",
      role: "CEO, AeroMéxico Private",
      content: "El servicio de Idyllic superó todas nuestras expectativas. La atención al detalle y el profesionalismo son incomparables.",
      rating: 5
    },
    {
      id: 2,
      name: "María González",
      role: "Directora de Operaciones, JetLux",
      content: "Desde que trabajamos con Idyllic, nuestras aeronaves lucen impecables. El sistema de reservas es increíblemente eficiente.",
      rating: 5
    },
    {
      id: 3,
      name: "Roberto Silva",
      role: "Propietario, Citation CJ3+",
      content: "La calidad del servicio ejecutivo es excepcional. El coating cerámico mantiene mi aeronave como nueva por meses.",
      rating: 5
    }
  ];

  const certifications = [
    "ISO 9001:2015",
    "AS9100D Aerospace",
    "IATA Safety Audit",
    "FAA Approved"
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
            Testimonios & Certificaciones
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: '#C0C0C0',
            maxWidth: '48rem',
            margin: '0 auto'
          }}>
            La confianza de nuestros clientes y las certificaciones internacionales respaldan nuestra excelencia.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '4rem'
        }}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="card-premium">
              <div style={{ display: 'flex', marginBottom: '1rem' }}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} style={{ width: '1.25rem', height: '1.25rem', color: '#4B2D83' }} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p style={{ color: '#1A1A1A', marginBottom: '1.5rem', fontStyle: 'italic' }}>
                "{testimonial.content}"
              </p>

              <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: '1rem' }}>
                <p style={{ fontWeight: '600', color: '#1A1A1A' }}>{testimonial.name}</p>
                <p style={{ color: '#C0C0C0', fontSize: '0.875rem' }}>{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{
          background: 'linear-gradient(to right, #4B2D83, #9333ea)',
          borderRadius: '1.5rem',
          padding: '3rem',
          color: 'white'
        }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '2rem', textAlign: 'center' }}>
            Certificaciones Internacionales
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '2rem'
          }}>
            {certifications.map((cert, index) => (
              <div key={index} style={{ textAlign: 'center' }}>
                <div style={{
                  width: '4rem',
                  height: '4rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '50%',
                  margin: '0 auto 0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <svg style={{ width: '2rem', height: '2rem' }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p style={{ fontWeight: '600', fontSize: '0.875rem' }}>{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}