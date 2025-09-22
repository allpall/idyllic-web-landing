"use client";

import { useState, useEffect } from "react";

interface GalleryItem {
  id: number;
  before: string;
  after: string;
  aircraft: string;
  service: string;
}

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isBeforeView, setIsBeforeView] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      before: "/images/gallery/cessna-citation-before.jpg",
      after: "/images/gallery/cessna-citation-after.jpg",
      aircraft: "Cessna Citation X",
      service: "Detailing Premium"
    },
    {
      id: 2,
      before: "/images/gallery/gulfstream-g650-before.jpg",
      after: "/images/gallery/gulfstream-g650-after.jpg",
      aircraft: "Gulfstream G650",
      service: "Detailing Ejecutivo"
    },
    {
      id: 3,
      before: "/images/gallery/bombardier-global-before.jpg",
      after: "/images/gallery/bombardier-global-after.jpg",
      aircraft: "Bombardier Global 7500",
      service: "Detailing Premium"
    }
  ];

  const currentItem = galleryItems[activeIndex];

  return (
    <section style={{ padding: '5rem 0', background: 'linear-gradient(to bottom, white, #F8F8F8)' }}>
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 'bold', color: '#1A1A1A', marginBottom: '1rem' }}>
            Galería Before/After
          </h2>
          <p style={{ fontSize: '1.25rem', color: '#C0C0C0', maxWidth: '48rem', margin: '0 auto' }}>
            Resultados que hablan por sí mismos. Cada aeronave transformada con precisión y excelencia.
          </p>
        </div>

        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '1.5rem',
            boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)',
            overflow: 'hidden'
          }}>
            <div style={{ aspectRatio: '16/9', position: 'relative' }}>
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to right, rgba(75, 45, 131, 0.1), rgba(147, 51, 234, 0.1))'
              }}></div>

              <div style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                zIndex: 20
              }}>
                <span style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '9999px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  transition: 'all 0.3s',
                  backgroundColor: isBeforeView ? '#1A1A1A' : '#4B2D83',
                  color: 'white',
                  display: 'inline-block'
                }}>
                  {isBeforeView ? "ANTES" : "DESPUÉS"}
                </span>
              </div>

              <div style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative'
              }}>
                <img
                  src={isBeforeView ? currentItem.before : currentItem.after}
                  alt={`${currentItem.aircraft} - ${isBeforeView ? 'Antes' : 'Después'}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const placeholder = target.nextElementSibling as HTMLElement;
                    if (placeholder) placeholder.style.display = 'flex';
                  }}
                />
                <div style={{
                  display: 'none',
                  position: 'absolute',
                  inset: 0,
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '2rem'
                }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{
                      width: '16rem',
                      height: '16rem',
                      background: 'linear-gradient(135deg, rgba(75, 45, 131, 0.2), rgba(147, 51, 234, 0.2))',
                      borderRadius: '1rem',
                      margin: '0 auto 1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <svg style={{ width: '8rem', height: '8rem', color: '#4B2D83' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p style={{ color: '#C0C0C0' }}>Agregar imagen: {isBeforeView ? currentItem.before : currentItem.after}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsBeforeView(!isBeforeView)}
                style={{ position: 'absolute', inset: 0, zIndex: 10, cursor: 'pointer', background: 'transparent', border: 'none' }}
                aria-label="Toggle before/after view"
              />
            </div>

            <div style={{ padding: '1.5rem' }}>
              <div style={{
                display: 'flex',
                flexDirection: isMobile ? 'column' : 'row',
                justifyContent: 'space-between',
                alignItems: isMobile ? 'stretch' : 'center',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div>
                  <h3 style={{
                    fontSize: isMobile ? '1.25rem' : '1.5rem',
                    fontWeight: 'bold',
                    color: '#1A1A1A'
                  }}>
                    {currentItem.aircraft}
                  </h3>
                  <p style={{
                    color: '#4B2D83',
                    fontWeight: '600',
                    fontSize: isMobile ? '0.875rem' : '1rem'
                  }}>
                    {currentItem.service}
                  </p>
                </div>
                <button
                  onClick={() => setIsBeforeView(!isBeforeView)}
                  className="btn-primary"
                  style={{
                    width: isMobile ? '100%' : 'auto'
                  }}
                >
                  {isBeforeView ? "Ver Después" : "Ver Antes"}
                </button>
              </div>

              <div style={{
                display: 'flex',
                gap: isMobile ? '0.5rem' : '1rem',
                justifyContent: 'center',
                overflowX: 'auto',
                padding: '0.5rem 0'
              }}>
                {galleryItems.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveIndex(index);
                      setIsBeforeView(true);
                    }}
                    style={{
                      minWidth: isMobile ? '5rem' : '6rem',
                      width: isMobile ? '5rem' : '6rem',
                      height: isMobile ? '3.5rem' : '4rem',
                      borderRadius: '0.5rem',
                      overflow: 'hidden',
                      transition: 'all 0.3s',
                      outline: index === activeIndex ? '3px solid #4B2D83' : 'none',
                      outlineOffset: '2px',
                      transform: index === activeIndex ? 'scale(1.05)' : 'scale(1)',
                      opacity: index === activeIndex ? 1 : 0.6,
                      border: 'none',
                      cursor: 'pointer',
                      background: 'linear-gradient(135deg, rgba(75, 45, 131, 0.3), rgba(147, 51, 234, 0.3))',
                      flexShrink: 0,
                      position: 'relative'
                    }}
                  >
                    <img
                      src={item.after}
                      alt={`${item.aircraft} miniatura`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        position: 'absolute',
                        inset: 0
                      }}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />
                    <div style={{ width: '100%', height: '100%', background: 'inherit' }}></div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginTop: '3rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '5rem',
                height: '5rem',
                backgroundColor: 'rgba(75, 45, 131, 0.1)',
                borderRadius: '50%',
                margin: '0 auto 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <svg style={{ width: '2.5rem', height: '2.5rem', color: '#4B2D83' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 style={{ fontWeight: 'bold', color: '#1A1A1A', marginBottom: '0.5rem' }}>Tiempo récord</h4>
              <p style={{ color: '#C0C0C0', fontSize: '0.875rem' }}>Servicio completo en 4-8 horas</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '5rem',
                height: '5rem',
                backgroundColor: 'rgba(75, 45, 131, 0.1)',
                borderRadius: '50%',
                margin: '0 auto 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <svg style={{ width: '2.5rem', height: '2.5rem', color: '#4B2D83' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h4 style={{ fontWeight: 'bold', color: '#1A1A1A', marginBottom: '0.5rem' }}>Garantía total</h4>
              <p style={{ color: '#C0C0C0', fontSize: '0.875rem' }}>100% satisfacción garantizada</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '5rem',
                height: '5rem',
                backgroundColor: 'rgba(75, 45, 131, 0.1)',
                borderRadius: '50%',
                margin: '0 auto 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <svg style={{ width: '2.5rem', height: '2.5rem', color: '#4B2D83' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 style={{ fontWeight: 'bold', color: '#1A1A1A', marginBottom: '0.5rem' }}>Productos premium</h4>
              <p style={{ color: '#C0C0C0', fontSize: '0.875rem' }}>Tecnología aerospace-grade</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}