import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';

// Carousel Component
const Carousel = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  const next = () => setCurrentIndex((currentIndex + 1) % images.length);
  const prev = () => setCurrentIndex((currentIndex - 1 + images.length) % images.length);

  useEffect(() => {
    if (!isExpanded) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsExpanded(false);
      if (images.length > 1) {
        if (e.key === 'ArrowRight') setCurrentIndex((i) => (i + 1) % images.length);
        if (e.key === 'ArrowLeft') setCurrentIndex((i) => (i - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isExpanded, images.length]);

  return (
    <>
    <div style={{
      position: 'relative',
      width: '100%',
      maxWidth: '500px',
      aspectRatio: '4/3',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
      backgroundColor: '#f5f5f5',
      fontFamily: 'Montserrat, Arial, Helvetica, sans-serif'
    }}>
      {/* Image Display */}
      {images && images.length > 0 && (
        <img 
          src={images[currentIndex]?.src || images[currentIndex]} 
          alt={images[currentIndex]?.alt || `Slide ${currentIndex + 1}`}
          onClick={() => setIsExpanded(true)}
          style={{
            width: '100%',
            height: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            display: 'block',
            margin: '0 auto',
            background: '#fff',
            cursor: 'pointer'
          }}
          onError={(e) => {
            console.error('Image failed to load:', e.target.src);
            e.target.style.display = 'none';
          }}
        />
      )}

      {/* Navigation Buttons */}
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            style={{
              position: 'absolute',
              left: 16,
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(255,255,255,0.9)',
              border: 'none',
              borderRadius: '50%',
              width: '48px',
              height: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = 'white'}
            onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.9)'}
          >
            <ChevronLeft size={28} color="#070111" />
          </button>

          <button
            onClick={next}
            style={{
              position: 'absolute',
              right: 16,
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(255,255,255,0.9)',
              border: 'none',
              borderRadius: '50%',
              width: '48px',
              height: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = 'white'}
            onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.9)'}
          >
            <ChevronRight size={28} color="#070111" />
          </button>

          {/* Dots Indicator */}
          <div style={{
            position: 'absolute',
            top: 16,
            right: 16,
            display: 'flex',
            gap: '8px'
          }}>
            {images.map((_, idx) => (
              <div
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: idx === currentIndex ? '#070111' : 'rgba(255,255,255,0.85)',
                  border: '1px solid rgba(7,1,17,0.35)',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.35)',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              />
            ))}
          </div>
        </>
      )}

    </div>

    {/* Expanded Lightbox Modal */}
    {isExpanded && images && images.length > 0 && createPortal(
      <div
        onClick={() => setIsExpanded(false)}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.78)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 99999,
          padding: '24px'
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            position: 'relative',
            width: '80vw',
            height: '80vh',
            minWidth: '300px',
            minHeight: '240px',
            backgroundColor: '#fff',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0,0,0,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <img
            src={images[currentIndex]?.src || images[currentIndex]}
            alt={images[currentIndex]?.alt || `Slide ${currentIndex + 1}`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
              background: '#fff'
            }}
          />

          {/* Close Button */}
          <button
            onClick={() => setIsExpanded(false)}
            aria-label="Close expanded image"
            style={{
              position: 'absolute',
              top: 16,
              right: 16,
              background: 'rgba(255,255,255,0.92)',
              border: 'none',
              borderRadius: '50%',
              width: '44px',
              height: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = 'white'}
            onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.92)'}
          >
            <X size={24} color="#070111" />
          </button>

          {/* Left / Right Navigation Buttons */}
          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                aria-label="Previous image"
                style={{
                  position: 'absolute',
                  left: 16,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'rgba(255,255,255,0.92)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '48px',
                  height: '48px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = 'white'}
                onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.92)'}
              >
                <ChevronLeft size={28} color="#070111" />
              </button>

              <button
                onClick={next}
                aria-label="Next image"
                style={{
                  position: 'absolute',
                  right: 16,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'rgba(255,255,255,0.92)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '48px',
                  height: '48px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = 'white'}
                onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.92)'}
              >
                <ChevronRight size={28} color="#070111" />
              </button>
            </>
          )}
        </div>
      </div>,
      document.body
    )}
    </>
  );
};

// Action link pill button with consistent hover effect for cards
export function CarouselLinkButton({ url, label }) {
  const [hover, setHover] = useState(false);
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        textDecoration: 'none',
        border: '2px solid #070111',
        borderRadius: '24px',
        background: hover ? 'transparent' : '#070111',
        color: hover ? '#070111' : 'white',
        fontFamily: 'Montserrat, Arial, Helvetica, sans-serif',
        fontWeight: 600,
        fontSize: '1.05rem',
        padding: '0 18px',
        height: '44px',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        cursor: 'pointer',
        transition: 'all 0.2s',
        boxShadow: '0 2px 8px rgba(0,0,0,0.16)'
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-label={label}
    >
      <ExternalLink size={20} />
      {label}
    </a>
  );
}

export default Carousel;