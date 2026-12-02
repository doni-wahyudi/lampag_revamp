import React from 'react';
import { 
  Ruler, 
  FileText, 
  Truck, 
  Layers, 
  Building, 
  Factory, 
  Home, 
  Store, 
  Landmark, 
  ArrowUpRight,
  MessageSquare,
  Compass,
  ClipboardCheck,
  ChevronRight,
  Wrench
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getFolderImages } from '../data/productsData';
import servicesHeroImg from '../assets/hero/services_hero.webp';
import productsHeroImg from '../assets/hero/products_hero.webp';
import servicesConsultation3dImg from '../assets/client/services_consultation_3d.webp';
import sectorCommercialImg from '../assets/client/sector_commercial_office.webp';
import sectorHospitalityImg from '../assets/client/sector_hospitality.webp';
import serviceMaintenanceDetailImg from '../assets/client/service_maintenance_detail.webp';
import factoryCncLineImg from '../assets/client/factory_cnc_profile_line.webp';
import factoryFrameAssemblyImg from '../assets/client/factory_frame_assembly.webp';
import privatresidenzImg from '../assets/portfolio/privatresidenz.webp';
import customUnitizedSampleImg from '../assets/Products/Custom Unitized System/custom_unitized_sample.webp';
import kreishausImg from '../assets/Products/Aluminum Sheet Metal/metal_panel_cladding_3.webp';
import acmBuilding2Img from '../assets/Products/Aluminum Composite Panels/acm_building_render_2.webp';
// High-Rise Picture Option 1 (active): '../assets/Products/Active Louver/the_bold_and_italic_louver.webp'
// High-Rise Picture Option 2 (available in assets): '../assets/Products/Aluminum Sheet Metal/alugp_sheet_metal_fabrication.webp'
import highRiseOption1Img from '../assets/Products/Active Louver/the_bold_and_italic_louver.webp';

const WhatWeOfferPage = ({ setActivePage }) => {
  const { langCode, t } = useLanguage();
  const isGerman = langCode === 'DE';

  const fws60Img = getFolderImages('FWS 60')[0] || serviceMaintenanceDetailImg;
  const aws90Img = getFolderImages('AWS 90 SI')[0] || customUnitizedSampleImg;
  const udc80Img = getFolderImages('AF UDC 80')[0] || customUnitizedSampleImg;

  const services = [
    {
      icon: <Ruler size={20} color="var(--lampag-green)" />,
      title: t.services.s1,
      desc: t.services.s1Desc,
      image: servicesConsultation3dImg
    },
    {
      icon: <Layers size={20} color="var(--lampag-green)" />,
      title: t.services.s2,
      desc: t.services.s2Desc,
      image: customUnitizedSampleImg
    },
    {
      icon: <Compass size={20} color="var(--lampag-green)" />,
      title: t.services.s3,
      desc: t.services.s3Desc,
      image: fws60Img
    },
    {
      icon: <FileText size={20} color="var(--lampag-green)" />,
      title: t.services.s4,
      desc: t.services.s4Desc,
      image: aws90Img
    },
    {
      icon: <Truck size={20} color="var(--lampag-green)" />,
      title: t.services.s5,
      desc: t.services.s5Desc,
      image: factoryFrameAssemblyImg
    },
    {
      icon: <Wrench size={20} color="var(--lampag-green)" />,
      title: t.services.s6,
      desc: t.services.s6Desc,
      image: serviceMaintenanceDetailImg
    }
  ];

  const industries = [
    {
      icon: <Building size={18} />,
      title: t.services.ind1,
      desc: t.services.ind1Desc,
      image: sectorCommercialImg
    },
    {
      icon: <Home size={18} />,
      title: t.services.ind2,
      desc: t.services.ind2Desc,
      image: privatresidenzImg
    },
    {
      icon: <Store size={18} />,
      title: t.services.ind3,
      desc: t.services.ind3Desc,
      image: sectorHospitalityImg
    },
    {
      icon: <Landmark size={18} />,
      title: t.services.ind4,
      desc: t.services.ind4Desc,
      image: kreishausImg
    },
    {
      icon: <Factory size={18} />,
      title: t.services.ind5,
      desc: t.services.ind5Desc,
      image: acmBuilding2Img
    },
    {
      icon: <Layers size={18} />,
      title: t.services.ind6,
      desc: t.services.ind6Desc,
      image: highRiseOption1Img
    }
  ];

  // 5-Stage Project Delivery Roadmap (Aligned 100% horizontally in 1 row on desktop)
  const deliveryProcess = [
    { 
      step: '01', 
      title: t.services.step1, 
      desc: t.services.step1Desc,
      icon: <MessageSquare size={18} color="var(--lampag-green)" />,
      image: servicesHeroImg
    },
    { 
      step: '02', 
      title: t.services.step2, 
      desc: t.services.step2Desc,
      icon: <Compass size={18} color="var(--lampag-green)" />,
      image: servicesConsultation3dImg
    },
    { 
      step: '03', 
      title: t.services.step3, 
      desc: t.services.step3Desc,
      icon: <Layers size={18} color="var(--lampag-green)" />,
      image: udc80Img
    },
    { 
      step: '04', 
      title: t.services.step4, 
      desc: t.services.step4Desc,
      icon: <ClipboardCheck size={18} color="var(--lampag-green)" />,
      image: factoryCncLineImg
    },
    { 
      step: '05', 
      title: t.services.step5, 
      desc: t.services.step5Desc,
      icon: <Factory size={18} color="var(--lampag-green)" />,
      image: productsHeroImg
    }
  ];

  const handleContact = () => {
    if (setActivePage) {
      setActivePage('contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* HERO BANNER - FULL SCREEN 1 */}
      <section 
        className="hero-full-banner"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 20, 14, 0.84), rgba(10, 20, 14, 0.94)), url("${servicesHeroImg}")`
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
                {t.services.heroTag}
              </span>
              <h1 style={{
                fontSize: '2.8rem',
                fontWeight: 800,
                lineHeight: 1.15,
                color: '#ffffff',
                margin: '10px 0 16px 0',
                letterSpacing: '-0.03em'
              }}>
                {t.services.heroTitle}
              </h1>
              <p style={{
                fontSize: '1.08rem',
                color: '#cbd5e1',
                lineHeight: 1.6,
                marginBottom: '20px',
                maxWidth: '520px'
              }}>
                {t.services.heroDesc}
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
                  {isGerman ? 'Ganzheitliches Engineering:' : 'Turnkey Engineering:'}
                </strong>{' '}
                {isGerman
                  ? 'Von der ersten CAD/BIM-Modellierung bis zur hochpräzisen CNC-Werksfertigung.'
                  : 'From initial CAD modeling to high-precision CNC fabrication.'}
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
                  src={servicesHeroImg} 
                  alt={isGerman 
                    ? "LAMPAG Ingenieurteam in Dortmund bei der CAD/BIM-Fassadenplanung" 
                    : "LAMPAG engineering team in Dortmund working on CAD and BIM façade elevations"} 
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
                      {isGerman ? 'CAD / BIM Fassadenstatik & Werkplanung' : 'CAD / BIM Façade Statics & Shop Drawings'}
                    </div>
                    <div style={{ color: '#94a3b8', fontSize: '0.74rem', fontFamily: 'var(--font-mono)' }}>
                      {isGerman ? '20+ Ingenieure & Architekten // Dortmund & Hamburg' : '20+ Architects & Engineers // Dortmund & Hamburg'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE OVERVIEW & BREAKDOWN - FULL SCREEN 2 */}
      <section className="screen-section" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-dim)' }}>
        <div className="container">
          <div className="section-header" style={{ maxWidth: '820px', marginBottom: '24px', textAlign: 'center', margin: '0 auto 24px auto' }}>
            <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--lampag-green)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {isGerman ? 'LEISTUNGEN & KOMPETENZEN' : 'CAPABILITIES & SERVICES'}
            </span>
            <h2 style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px' }}>{t.services.serviceTitle}</h2>
            <p style={{ marginTop: '6px', fontSize: '0.96rem', color: '#475569', lineHeight: 1.55 }}>
              {t.services.serviceDesc}
            </p>
          </div>

          <div className="grid-3" style={{ gap: '18px' }}>
            {services.map((item, idx) => (
              <div key={idx} style={{
                backgroundColor: '#ffffff',
                border: '1px solid var(--border-dim)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-wf)',
                transition: 'all 0.2s ease',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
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
                <div style={{ position: 'relative', height: '120px', width: '100%', overflow: 'hidden', backgroundColor: '#0d1a12' }}>
                  <img 
                    src={item.image} 
                    alt={`${item.title} - Precision aluminium engineering and technical consultation service`} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} 
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: '8px',
                    left: '10px',
                    width: '34px',
                    height: '34px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 3px 8px rgba(0,0,0,0.18)',
                    border: '1px solid #c6e6cd'
                  }}>
                    {item.icon}
                  </div>
                </div>
                <div style={{ padding: '14px 16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '6px' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.84rem', color: '#64748b', lineHeight: 1.48 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES WE SERVE - FULL SCREEN 3 */}
      <section className="screen-section" style={{ backgroundColor: '#f4f8f5', borderBottom: '1px solid var(--border-dim)' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '24px', textAlign: 'center' }}>
            <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--lampag-green)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {isGerman ? 'BRANCHENKOMPETENZ' : 'SECTOR EXPERTISE'}
            </span>
            <h2 style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px' }}>{t.whatweoffer.sectorsHeroTitle}</h2>
            <p style={{ color: '#64748b', fontSize: '0.95rem', marginTop: '6px' }}>{t.whatweoffer.sectorsHeroDesc}</p>
          </div>

          <div className="grid-3" style={{ gap: '18px' }}>
            {industries.map((ind, idx) => (
              <div key={idx} style={{
                backgroundColor: '#ffffff',
                border: '1px solid var(--border-dim)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-wf)',
                transition: 'all 0.2s ease',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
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
                <div style={{ position: 'relative', height: '120px', width: '100%', overflow: 'hidden', backgroundColor: '#0d1a12' }}>
                  <img 
                    src={ind.image} 
                    alt={`${ind.title} - Architectural aluminium systems and building façade application`} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} 
                  />
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    width: '32px',
                    height: '32px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'rgba(13, 26, 18, 0.85)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--lampag-green)',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
                  }}>
                    {ind.icon}
                  </div>
                </div>
                <div style={{ padding: '14px 16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h4 style={{ fontSize: '1.02rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '6px' }}>{ind.title}</h4>
                  <p style={{ fontSize: '0.84rem', color: '#64748b', lineHeight: 1.48 }}>{ind.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT DELIVERY PROCESS - 5-STEP HORIZONTAL ROADMAP (100% BALANCED WITH ZERO VOID) */}
      <section className="screen-section" style={{ backgroundColor: '#ffffff' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '36px', textAlign: 'center' }}>
            <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--lampag-green)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {isGerman ? 'PROJEKTABLAUF' : 'ENGINEERING ROADMAP'}
            </span>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--text-main)', marginTop: '4px' }}>
              {t.whatweoffer.processTitle}
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.96rem', marginTop: '6px', maxWidth: '640px', margin: '6px auto 0 auto' }}>
              {isGerman
                ? 'Strukturierter, transparenter 5-Phasen-Projektablauf von der Erstberatung bis zur präzisen Werksfertigung.'
                : 'Structured, transparent 5-stage engineering workflow from initial consultation to precision manufacturing delivery.'}
            </p>
          </div>

          {/* 5-Step Horizontal Connected Pipeline (1 row on desktop, vertical on mobile/tablet) */}
          <div className="process-roadmap-grid" style={{ marginBottom: '40px' }}>
            {deliveryProcess.map((proc, idx) => (
              <div 
                key={idx} 
                style={{
                  backgroundColor: '#ffffff',
                  border: '1.5px solid var(--border-dim)',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-wf)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.25s ease',
                  overflow: 'hidden'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--lampag-green)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 12px 28px rgba(57, 158, 82, 0.14)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border-dim)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-wf)';
                }}
              >
                <div>
                  {/* Step Image Header with Phase Badge */}
                  <div style={{ position: 'relative', height: '90px', width: '100%', overflow: 'hidden', backgroundColor: '#0d1a12' }}>
                    <img 
                      src={proc.image} 
                      alt={`${proc.title} - LAMPAG engineering and fabrication milestone`} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} 
                    />
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to bottom, rgba(10, 20, 14, 0.25), rgba(10, 20, 14, 0.85))'
                    }} />
                    <div style={{
                      position: 'absolute',
                      bottom: '8px',
                      left: '8px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      backgroundColor: 'var(--lampag-green)',
                      color: '#ffffff',
                      padding: '2px 8px',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 800
                    }}>
                      PHASE {proc.step}
                    </div>
                  </div>

                  <div style={{ padding: '14px 14px 10px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <div style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--lampag-green-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        {proc.icon}
                      </div>
                      <h3 style={{ fontSize: '0.96rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.25 }}>
                        {proc.title}
                      </h3>
                    </div>

                    <p style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.45 }}>
                      {proc.desc}
                    </p>
                  </div>
                </div>

                {/* Subtle Step Bottom Bar */}
                <div style={{
                  padding: '8px 14px',
                  borderTop: '1px dashed var(--border-dim)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.7rem',
                  fontFamily: 'var(--font-mono)',
                  color: '#94a3b8'
                }}>
                  <span>{isGerman ? 'SCHRITT' : 'STAGE'} {proc.step}/05</span>
                  {idx < deliveryProcess.length - 1 && (
                    <ChevronRight size={14} color="var(--lampag-green)" />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Action Button */}
          <div style={{ textAlign: 'center' }}>
            <button className="btn-pill-green" onClick={handleContact} style={{ fontSize: '0.95rem', padding: '12px 28px' }}>
              {t.whatweoffer.processBtn} <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhatWeOfferPage;
