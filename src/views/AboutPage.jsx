import React from 'react';
import { ShieldCheck, CheckCircle2, Factory, Award, Building, Wrench, RefreshCw, Handshake, ExternalLink, Leaf } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import schuecoPartnerBlack from '../assets/brand/schueco_partner_black.webp';
import aboutHeroImg from '../assets/hero/about_hero.webp';

const AboutPage = () => {
  const { langCode, t } = useLanguage();
  const isGerman = langCode === 'DE';

  const strengths = [
    {
      icon: <ShieldCheck size={22} color="var(--lampag-green)" />,
      title: t.about.pillar1,
      desc: t.about.pillar1Desc
    },
    {
      icon: <Wrench size={22} color="var(--lampag-green)" />,
      title: t.about.pillar2,
      desc: t.about.pillar2Desc
    },
    {
      icon: <Building size={22} color="var(--lampag-green)" />,
      title: t.about.pillar3,
      desc: t.about.pillar3Desc
    },
    {
      icon: <Award size={22} color="var(--lampag-green)" />,
      title: t.about.pillar4,
      desc: t.about.pillar4Desc
    },
    {
      icon: <Factory size={22} color="var(--lampag-green)" />,
      title: t.about.pillar5,
      desc: t.about.pillar5Desc
    },
    {
      icon: <CheckCircle2 size={22} color="var(--lampag-green)" />,
      title: t.about.pillar6,
      desc: t.about.pillar6Desc
    },
    {
      icon: <RefreshCw size={22} color="var(--lampag-green)" />,
      title: t.about.pillar7,
      desc: t.about.pillar7Desc
    },
    {
      icon: <Handshake size={22} color="var(--lampag-green)" />,
      title: t.about.pillar8,
      desc: t.about.pillar8Desc
    }
  ];

  return (
    <div>
      {/* HERO BANNER - FULL SCREEN 1 */}
      <section 
        className="hero-full-banner"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 20, 14, 0.84), rgba(10, 20, 14, 0.94)), url("${aboutHeroImg}")`
        }}
      >
        <div className="container">
          <div className="hero-content-wrapper">
            <div>
              <span style={{
                color: 'var(--lampag-green)',
                fontWeight: 700,
                fontSize: '0.82rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-mono)'
              }}>
                {t.about.heroTag}
              </span>
              <h1 style={{
                fontSize: '2.8rem',
                fontWeight: 800,
                lineHeight: 1.15,
                color: '#ffffff',
                margin: '10px 0 16px 0',
                letterSpacing: '-0.03em'
              }}>
                {t.about.heroTitle}
              </h1>
              <p style={{
                fontSize: '1.08rem',
                color: '#cbd5e1',
                lineHeight: 1.6,
                marginBottom: '20px',
                maxWidth: '520px'
              }}>
                {t.about.heroDesc}
              </p>

              <div style={{
                padding: '10px 16px',
                backgroundColor: 'rgba(57, 158, 82, 0.15)',
                borderLeft: '3px solid var(--lampag-green)',
                borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
                fontSize: '0.86rem',
                color: '#e2e8f0'
              }}>
                <strong style={{ color: 'var(--lampag-green)' }}>
                  {isGerman ? 'Deutsche Fertigungsexzellenz:' : 'German Manufacturing Excellence:'}
                </strong>{' '}
                {isGerman
                  ? 'Member of Alu Group mit 50.000 m² jährlicher Produktionskapazität.'
                  : 'Member of Alu Group with 50,000 m² annual production capacity.'}
              </div>
            </div>

            <div>
              <div style={{
                position: 'relative',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                boxShadow: '0 20px 45px rgba(0,0,0,0.45)',
                border: '1px solid rgba(57, 158, 82, 0.45)'
              }}>
                <img 
                  src={aboutHeroImg} 
                  alt={isGerman 
                    ? "Innenansicht der modernen LAMPAG Produktionshalle und CNC-Fertigung in Dortmund" 
                    : "Interior view of the modern LAMPAG production hall and CNC manufacturing facility in Dortmund"}
                  style={{ width: '100%', height: '340px', objectFit: 'cover', display: 'block' }}
                />
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(transparent, rgba(10, 20, 14, 0.95))',
                  padding: '16px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{ color: '#ffffff', fontSize: '0.92rem', fontWeight: 800 }}>
                      {isGerman ? 'LAMPAG Produktionswerk Dortmund' : 'LAMPAG Production Facility Dortmund'}
                    </div>
                    <div style={{ color: '#94a3b8', fontSize: '0.74rem', fontFamily: 'var(--font-mono)' }}>
                      {isGerman ? 'Member of Alu Group // 50.000 m² Kapazität' : 'Member of Alu Group // 50,000 m² Capacity'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: WHO WE ARE - FULL SCREEN 2 */}
      <section className="screen-section" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-dim)' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '40px', alignItems: 'center' }}>
            <div>
              <span style={{
                fontSize: '0.78rem',
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                color: 'var(--lampag-green)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: '6px',
                display: 'block'
              }}>
                ABOUT LAMPAG
              </span>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '14px', lineHeight: 1.2 }}>{t.about.whoTitle}</h2>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.65, color: '#334155', marginBottom: '12px' }}>
                {t.about.whoP1}
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.65, color: '#334155', marginBottom: '12px' }}>
                {t.about.whoP2}
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.65, color: '#334155' }}>
                {t.about.whoP3}
              </p>
            </div>

            <div style={{
              padding: '28px 32px',
              backgroundColor: '#f8fafc',
              border: '1px solid var(--border-dim)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-wf)'
            }}>
              <div style={{
                fontSize: '0.8rem',
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                color: 'var(--lampag-green)',
                letterSpacing: '0.08em',
                marginBottom: '16px',
                textTransform: 'uppercase'
              }}>
                {isGerman ? 'UNTERNEHMEN AUF EINEN BLICK' : 'COMPANY AT A GLANCE'}
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <li style={{ borderBottom: '1px dashed var(--border-dim)', paddingBottom: '12px' }}>
                  <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--lampag-green)' }}>
                    Made in Germany
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#64748b' }}>
                    {isGerman
                      ? 'Präzisionsgefertigte Aluminiumsysteme mit hochwertiger Qualitätsfertigung.'
                      : 'Precision-engineered aluminium systems with quality manufacturing.'}
                  </div>
                </li>
                <li style={{ borderBottom: '1px dashed var(--border-dim)', paddingBottom: '12px' }}>
                  <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--lampag-green)' }}>
                    {isGerman ? '50.000 m²' : '50,000 m²'}
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#64748b' }}>
                    {isGerman
                      ? 'Jährliche Produktionskapazität mit moderner Schüco CNC-Automatisierung.'
                      : 'Annual production capacity with advanced Schüco CNC automation.'}
                  </div>
                </li>
                <li>
                  <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--lampag-green)' }}>
                    {isGerman ? '50+ Jahre' : '50+ Years'}
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#64748b' }}>
                    {isGerman
                      ? 'Regionale Teamerfahrung im Aluminiumbau.'
                      : 'Regional team expertise in aluminium construction.'}
                  </div>
                </li>
              </ul>

              <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border-dim)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                <img 
                  src={schuecoPartnerBlack} 
                  alt="Schüco Partner" 
                  style={{ height: '24px', width: 'auto', display: 'block', opacity: 0.85 }}
                />
                <a
                  href="https://alugp.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--lampag-anthracite)', letterSpacing: '0.02em', textDecoration: 'none' }}
                >
                  Member of <span style={{ color: 'var(--lampag-green)', fontWeight: 800 }}>Alu Group</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PHILOSOPHY & APPROACH - FULL SCREEN 3 */}
      <section className="screen-section" style={{ backgroundColor: '#f4f8f5', borderBottom: '1px solid var(--border-dim)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--lampag-green)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              OUR FOUNDATIONS
            </span>
            <h2 style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px' }}>
              Engineering Philosophy & Approach
            </h2>
          </div>

          <div className="grid-2" style={{ gap: '28px', alignItems: 'stretch' }}>
            <div style={{
              padding: '32px',
              backgroundColor: '#ffffff',
              border: '1px solid var(--border-dim)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-wf)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--lampag-green)' }}>[OUR PHILOSOPHY]</span>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '6px', marginBottom: '12px', color: 'var(--text-main)' }}>{t.about.philosophyTitle}</h3>
              <p style={{ fontSize: '0.95rem', color: '#64748b', lineHeight: 1.65 }}>
                {t.about.philosophyDesc}
              </p>
            </div>

            <div style={{
              padding: '32px',
              backgroundColor: '#ffffff',
              border: '1px solid var(--border-dim)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-wf)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--lampag-green)' }}>[OUR APPROACH]</span>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '6px', marginBottom: '12px', color: 'var(--text-main)' }}>{t.about.approachTitle}</h3>
              <p style={{ fontSize: '0.95rem', color: '#64748b', lineHeight: 1.65 }}>
                {t.about.approachDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: 8 CORE STRENGTHS - BALANCED 4x2 GRID (NO EMPTY SLOTS) */}
      <section className="screen-section" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-dim)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--lampag-green)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              OUR EXPERTISE
            </span>
            <h2 style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px' }}>{t.about.strengthsTitle}</h2>
            <p style={{ color: '#64748b', marginTop: '6px', fontSize: '0.95rem' }}>Our 8 core operational pillars ensuring reliability, precision, and building longevity.</p>
          </div>

          {/* Perfectly Balanced 4-Column Grid on Desktop (4x2 = 8 items) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '16px'
          }}>
            {strengths.map((item, index) => (
              <div key={index} style={{
                padding: '20px',
                backgroundColor: '#ffffff',
                border: '1px solid var(--border-dim)',
                borderRadius: 'var(--radius-md)',
                transition: 'all 0.2s ease',
                boxShadow: 'var(--shadow-wf)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--lampag-green)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(57, 158, 82, 0.12)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border-dim)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-wf)';
              }}
              >
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--lampag-green-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '12px'
                }}>
                  {item.icon}
                </div>
                <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px', minHeight: '2.4rem', lineHeight: 1.3 }}>
                  {item.title}
                </h4>
                <p style={{ fontSize: '0.84rem', color: '#64748b', lineHeight: 1.5 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: SUSTAINABILITY - FULL SCREEN 5 */}
      <section className="screen-section" style={{ backgroundColor: '#eaf5ed' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--lampag-green)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {isGerman ? 'ÖKOLOGISCHE VERANTWORTUNG' : 'ENVIRONMENTAL RESPONSIBILITY'}
            </span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--lampag-green-dark)', marginTop: '4px' }}>
              {t.about.sustainabilityTitle}
            </h2>
          </div>
          <div className="grid-2" style={{ gap: '28px', marginBottom: '24px' }}>
            <div style={{ padding: '28px', backgroundColor: '#ffffff', border: '1px solid #c6e6cd', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-wf)' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--lampag-green-dark)', marginBottom: '10px' }}>
                {t.about.sustainabilitySub1 || 'Sustainability'}
              </h3>
              <p style={{ fontSize: '0.94rem', color: '#334155', lineHeight: 1.65 }}>
                {t.about.sustainabilityP1}
              </p>
            </div>

            <div style={{ padding: '28px', backgroundColor: '#ffffff', border: '1px solid #c6e6cd', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-wf)' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--lampag-green-dark)', marginBottom: '10px' }}>
                {t.about.sustainabilitySub2 || 'Our Commitment'}
              </h3>
              <p style={{ fontSize: '0.94rem', color: '#334155', lineHeight: 1.65 }}>
                {t.about.sustainabilityP2}
              </p>
            </div>
          </div>

          {/* Official Schüco Carbon Control Certificate Highlight */}
          <div style={{
            backgroundColor: '#0d1a12',
            border: '1.5px solid var(--lampag-green)',
            borderRadius: 'var(--radius-md)',
            padding: '24px 28px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
            boxShadow: '0 12px 28px rgba(13, 26, 18, 0.16)'
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', flex: '1 1 420px' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(104, 184, 36, 0.18)',
                border: '1px solid var(--lampag-green)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                marginTop: '2px'
              }}>
                <Leaf size={22} color="var(--lampag-green)" aria-hidden="true" />
              </div>
              <div>
                <div style={{
                  fontSize: '0.74rem',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  color: 'var(--lampag-green)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '4px'
                }}>
                  {isGerman ? 'SCHÜCO CARBON CONTROL · AUSZEICHNUNG' : 'SCHÜCO CARBON CONTROL · CERTIFIED AWARD'}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff', marginBottom: '6px' }}>
                  {isGerman
                    ? '46% CO₂e-Einsparung durch Schüco Low Carbon Aluminium'
                    : '46% CO₂e Reduction with Schüco Low Carbon Aluminium'}
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.55, margin: 0 }}>
                  {isGerman
                    ? 'Seit dem 01.06.2025 verarbeitet Alugroup GmbH ausschließlich Schüco Low Carbon Aluminium-Profile und spart damit rund 3,27 Tonnen CO₂e pro Tonne Aluminium-Profil ein (gemäß EPD Oktober 2023).'
                    : 'Since June 1, 2025, Alugroup GmbH exclusively processes Schüco Low Carbon Aluminium profiles, saving approximately 3.27 tonnes of CO₂e per tonne of aluminium profile (per EPD October 2023).'}
                </p>
              </div>
            </div>
            <a
              href={`${import.meta.env.BASE_URL}certificates/schueco-carbon-control.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-green"
              style={{ textDecoration: 'none', fontSize: '0.88rem', padding: '10px 20px' }}
            >
              <span>{isGerman ? 'Zertifikat ansehen (PDF)' : 'View Certificate (PDF)'}</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
