import React, { useState, useEffect } from 'react';
import { X, MapPin, Building, Wrench, Layers, Calendar, UserCheck, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const ProjectModal = ({ project, onClose }) => {
  const { langCode } = useLanguage();
  const isGerman = langCode === 'DE';
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const imagesList = project
    ? (project.images && project.images.length > 0 ? project.images : (project.image ? [project.image] : []))
    : [];

  useEffect(() => {
    setActiveImageIndex(0);
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && imagesList.length > 1) {
        setActiveImageIndex((prev) => (prev === 0 ? imagesList.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight' && imagesList.length > 1) {
        setActiveImageIndex((prev) => (prev + 1) % imagesList.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, imagesList.length, onClose]);

  if (!project) return null;

  const safeIndex = imagesList.length > 0 ? activeImageIndex % imagesList.length : 0;
  const currentImage = imagesList[safeIndex] || project.image;

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1050 }}>
      <div 
        className="modal-content" 
        style={{ 
          maxWidth: '820px', 
          maxHeight: '90vh', 
          overflowY: 'auto',
          borderRadius: 'var(--radius-md)',
          padding: '28px'
        }} 
        onClick={e => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        {/* Top Tag */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
          <span style={{
            fontSize: '0.74rem',
            fontFamily: 'var(--font-mono)',
            fontWeight: 700,
            color: 'var(--lampag-green)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase'
          }}>
            {isGerman ? 'ARCHITEKTUR-REFERENZ // LAMPAG' : 'ARCHITECTURAL REFERENCE // LAMPAG'}
          </span>
        </div>

        <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px', letterSpacing: '-0.02em' }}>
          {isGerman ? (project.titleDE || project.title) : project.title}
        </h3>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', fontSize: '0.86rem', color: '#64748b', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <MapPin size={15} color="var(--lampag-green)" /> 
            <strong>{isGerman ? 'Standort:' : 'Location:'}</strong> {isGerman ? (project.locationDE || project.location) : project.location}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Building size={15} color="var(--lampag-green)" /> 
            <strong>{isGerman ? 'Sektor:' : 'Sector:'}</strong> {isGerman ? (project.sectorDE || project.sector) : project.sector}
          </div>
          {project.completion && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Calendar size={15} color="var(--lampag-green)" /> 
              <strong>{isGerman ? 'Fertigstellung:' : 'Completion:'}</strong> {project.completion}
            </div>
          )}
          {project.architect && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <UserCheck size={15} color="var(--lampag-green)" /> 
              <strong>{isGerman ? 'Architektur:' : 'Architect:'}</strong> {isGerman ? (project.architectDE || project.architect) : project.architect}
            </div>
          )}
        </div>

        {/* Project Image Carousel */}
        <div style={{ marginBottom: '22px' }}>
          <div style={{
            position: 'relative',
            borderRadius: 'var(--radius-sm)',
            overflow: 'hidden',
            boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
            border: '1px solid var(--border-dim)',
            backgroundColor: '#0d1a12'
          }}>
            <img
              src={currentImage}
              alt={`${isGerman ? (project.titleDE || project.title) : project.title} (${safeIndex + 1} / ${imagesList.length})`}
              style={{ width: '100%', height: '360px', objectFit: 'cover', display: 'block' }}
            />

            {imagesList.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveImageIndex((prev) => (prev === 0 ? imagesList.length - 1 : prev - 1))}
                  aria-label="Previous project image"
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(13, 26, 18, 0.75)',
                    border: '1px solid rgba(255, 255, 255, 0.35)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveImageIndex((prev) => (prev + 1) % imagesList.length)}
                  aria-label="Next project image"
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(13, 26, 18, 0.75)',
                    border: '1px solid rgba(255, 255, 255, 0.35)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>

                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(transparent, rgba(10, 20, 14, 0.85))',
                  padding: '10px 14px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span style={{ color: '#ffffff', fontSize: '0.76rem', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                    [{safeIndex + 1}/{imagesList.length}]
                  </span>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    {imagesList.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        aria-label={`Select image ${idx + 1}`}
                        style={{
                          width: idx === safeIndex ? '16px' : '8px',
                          height: '8px',
                          borderRadius: 'var(--radius-pill)',
                          border: 'none',
                          padding: 0,
                          cursor: 'pointer',
                          backgroundColor: idx === safeIndex ? 'var(--lampag-green)' : 'rgba(255, 255, 255, 0.55)',
                          transition: 'all 0.2s ease'
                        }}
                      />
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {imagesList.length > 1 && (
            <div style={{
              display: 'flex',
              gap: '8px',
              marginTop: '10px',
              overflowX: 'auto',
              paddingBottom: '4px'
            }}>
              {imagesList.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`Thumbnail ${idx + 1}`}
                  style={{
                    border: safeIndex === idx ? '2px solid var(--lampag-green)' : '1px solid #cbd5e1',
                    borderRadius: 'var(--radius-sm)',
                    padding: 0,
                    width: '64px',
                    height: '48px',
                    overflow: 'hidden',
                    backgroundColor: '#f8fafc',
                    cursor: 'pointer',
                    flexShrink: 0
                  }}
                >
                  <img
                    src={imgUrl}
                    alt={`${isGerman ? (project.titleDE || project.title) : project.title} thumbnail ${idx + 1}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Summary Description */}
        <div style={{ marginBottom: '20px' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)' }}>
            <Layers size={17} color="var(--lampag-green)" /> 
            {isGerman ? 'Projektdetails & Ausführung:' : 'Engineering Summary:'}
          </h4>
          <p style={{ fontSize: '0.94rem', color: '#334155', lineHeight: 1.65 }}>
            {isGerman ? (project.summaryDE || project.summary) : project.summary}
          </p>
        </div>

        {/* Technical Specifications Grid */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '12px',
          marginBottom: '24px'
        }}>
          <div style={{
            backgroundColor: '#eaf5ed', 
            padding: '14px 16px', 
            borderRadius: 'var(--radius-sm)',
            border: '1px solid #c6e6cd'
          }}>
            <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--lampag-green-dark)', textTransform: 'uppercase', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Wrench size={13} color="var(--lampag-green)" /> 
              {isGerman ? 'Eingesetzte Schüco-Systeme:' : 'Schüco Systems Deployed:'}
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--lampag-green-dark)' }}>
              {isGerman ? (project.systemsDE || project.systems) : project.systems}
            </div>
          </div>

          {(project.glass || project.glassArea) && (
            <div style={{
              backgroundColor: '#f8fafc', 
              padding: '14px 16px', 
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-dim)'
            }}>
              <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '4px' }}>
                {isGerman ? 'Verglasung / Spezifikation:' : 'Glazing & Performance:'}
              </div>
              <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#1e293b' }}>
                {isGerman ? (project.glassDE || project.glass) : project.glass}
                {project.glassArea && ` • ${project.glassArea}`}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', paddingTop: '12px', borderTop: '1px solid var(--border-dim)' }}>
          {project.lampagUrl ? (
            <a 
              href={project.lampagUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--lampag-green-dark)',
                fontSize: '0.86rem',
                fontWeight: 700,
                textDecoration: 'none'
              }}
            >
              <span>{isGerman ? 'Auf lampag.com ansehen' : 'View on lampag.com'}</span>
              <ExternalLink size={14} />
            </a>
          ) : <div />}

          <button className="btn-pill-green" onClick={onClose} style={{ padding: '8px 22px', fontSize: '0.88rem' }}>
            {isGerman ? 'Schließen' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
