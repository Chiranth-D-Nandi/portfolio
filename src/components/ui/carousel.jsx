import { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

// Carousel Component
const Carousel = ({ images, showGithub = false, githubUrl = '', liveDemoUrl = '', pypiUrl = '', proofOfWorkUrl = '' }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((currentIndex + 1) % images.length);
  const prev = () => setCurrentIndex((currentIndex - 1 + images.length) % images.length);

  return (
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
          style={{
            width: '100%',
            height: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            display: 'block',
            margin: '0 auto',
            background: '#fff'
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

      {( (showGithub && githubUrl) || liveDemoUrl || pypiUrl || proofOfWorkUrl ) && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          position: 'absolute',
          left: 24,
          right: 24,
          bottom: 24
        }}>
          {showGithub && githubUrl && (
            <CarouselLinkButton url={githubUrl} label="View on GitHub" />
          )}
          {pypiUrl && (
            <CarouselLinkButton url={pypiUrl} label="View on PyPI" />
          )}
          {liveDemoUrl && (
            <CarouselLinkButton url={liveDemoUrl} label="Live Demo" />
          )}
          {proofOfWorkUrl && (
            <CarouselLinkButton url={proofOfWorkUrl} label="Proof of Work" />
          )}
        </div>
      )}
    </div>
  );
};

// Action link pill button with consistent hover effect
function CarouselLinkButton({ url, label }) {
  const [hover, setHover] = useState(false);
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        textDecoration: 'none',
        border: hover ? '2px solid #ffd84d' : '2px solid #070111',
        borderRadius: '24px',
        background: hover ? '#ffd84d' : '#070111',
        color: hover ? '#070111' : 'white',
        fontFamily: 'Montserrat, Arial, Helvetica, sans-serif',
        fontWeight: 600,
        fontSize: '1.05rem',
        padding: '0 18px',
        height: '46px',
        display: 'flex',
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