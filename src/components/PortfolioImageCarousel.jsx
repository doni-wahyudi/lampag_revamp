import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Interactive image carousel used on Portfolio & Homepage reference cards.
 * Navigation controls stop event propagation so cycling photos does not trigger card selection.
 * Temporarily inactive by default (`enableSlider = false`) pending client confirmation; set `enableSlider={true}` to reactivate.
 */
const PortfolioImageCarousel = ({
  images = [],
  altBase = 'Architectural project',
  height = '150px',
  borderRadius = 'var(--radius-sm)',
  enableSlider = false
}) => {
  const validImages = Array.isArray(images) && images.length > 0 ? images : [];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [images]);

  const safeIndex = enableSlider && validImages.length > 0 ? currentIndex % validImages.length : 0;
  const currentSrc = validImages[safeIndex] || '';

  const handlePrev = (e) => {
    e.stopPropagation();
    if (validImages.length <= 1) return;
    setCurrentIndex((prev) => (prev === 0 ? validImages.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    if (validImages.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % validImages.length);
  };

  const handleSelectDot = (e, idx) => {
    e.stopPropagation();
    setCurrentIndex(idx);
  };

  return (
    <div style={{
      width: '100%',
      height,
      overflow: 'hidden',
      borderRadius,
      position: 'relative',
      backgroundColor: '#0d1a12'
    }}>
      {currentSrc && (
        <img
          src={currentSrc}
          alt={enableSlider ? `${altBase} (${safeIndex + 1} / ${validImages.length})` : altBase}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'opacity 0.25s ease' }}
        />
      )}

      {/* Card slider controls kept intact for reactivation once confirmed with client */}
      {enableSlider && validImages.length > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous project image"
            style={{
              position: 'absolute',
              left: '8px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: 'rgba(13, 26, 18, 0.72)',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 3,
              transition: 'background-color 0.2s ease'
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--lampag-green)'; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'rgba(13, 26, 18, 0.72)'; }}
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next project image"
            style={{
              position: 'absolute',
              right: '8px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: 'rgba(13, 26, 18, 0.72)',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 3,
              transition: 'background-color 0.2s ease'
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--lampag-green)'; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'rgba(13, 26, 18, 0.72)'; }}
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>

          <div style={{
            position: 'absolute',
            bottom: '8px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 8px',
            borderRadius: 'var(--radius-pill)',
            backgroundColor: 'rgba(13, 26, 18, 0.68)',
            zIndex: 3
          }}>
            {validImages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => handleSelectDot(e, idx)}
                aria-label={`View image ${idx + 1} of ${validImages.length}`}
                style={{
                  width: idx === safeIndex ? '14px' : '7px',
                  height: '7px',
                  borderRadius: 'var(--radius-pill)',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  backgroundColor: idx === safeIndex ? 'var(--lampag-green)' : 'rgba(255, 255, 255, 0.6)',
                  transition: 'all 0.2s ease'
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default PortfolioImageCarousel;
