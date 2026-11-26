// Comprehensive Schüco & Custom Aluminium Systems Catalog with Client Assets & Verified URLs

const productImages = import.meta.glob('../assets/Products/**/*.{webp,jpg,jpeg,png}', { eager: true, import: 'default' });

// Helper to get all image URLs for a folder
export const getFolderImages = (folderName) => {
  const matchingKeys = Object.keys(productImages).filter(key => 
    key.includes(`/Products/${folderName}/`) || key.includes(`\\Products\\${folderName}\\`)
  );
  return matchingKeys.map(key => productImages[key]);
};

export const productsCatalog = [
  // =========================================================================
  // 4.1 ALUMINIUM WINDOWS (/product/windows) - 7 Products
  // =========================================================================
  {
    id: 'aws-50-ni',
    folder: 'AWS 50 NI',
    name: 'Schüco AWS 50.NI',
    categoryKey: 'windows',
    categoryName: 'Aluminium Windows',
    categoryNameDE: 'Aluminium-Fenster',
    series: 'Non-Insulated Series',
    tagline: 'Non-insulated window system for interior partitions and warm climates',
    taglineDE: 'Unisoliertes Fenstersystem für Innenabtrennungen und Warmklima',
    spec: 'Non-insulated aluminium window system with 50 mm basic depth, optimized for interior partition walls, shopping mall vestibules, and warm climate architecture.',
    specDE: 'Unisoliertes Aluminium-Fenstersystem mit 50 mm Bautiefe, optimiert für Raumabtrennungen im Innenbereich, Windfänge und Warmklima-Architektur.',
    depth: '50 mm',
    faceWidth: 'From 51 mm',
    uValue: 'Non-insulated (Internal)',
    soundReduction: 'Up to 38 dB (Rw)',
    burglarResistance: 'Up to RC2 (DIN EN 1627)',
    glassThickness: 'Up to 32 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/fenster/Aluminium/aws-50-ni',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/windows/aluminium-/aws-50-ni',
    features: [
      'Lightweight, narrow profile geometries for elegant interior architecture',
      'Ideal for vestibules, shopping mall storefronts, and interior office cubicles',
      'High mechanical resistance and easy fabrication workflow',
      'Modular compatibility with ADS 50 non-insulated doors'
    ]
  },
  {
    id: 'aws-65',
    folder: 'AWS 65',
    name: 'Schüco AWS 65',
    categoryKey: 'windows',
    categoryName: 'Aluminium Windows',
    categoryNameDE: 'Aluminium-Fenster',
    series: 'AWS Series (Basic Line)',
    tagline: 'Economical standard window series for modern new builds & renovations',
    taglineDE: 'Wirtschaftliche Standard-Fensterserie für Neubau und Sanierung',
    spec: 'Standard aluminium window series with 65 mm basic profile depth, offering solid thermal insulation with Uf values down to 1.9 W/(m²K) and durable German hardware.',
    specDE: 'Standard-Aluminiumfensterserie mit 65 mm Bautiefe, solider Wärmedämmung mit Uf-Werten bis zu 1,9 W/(m²K) und robuster deutscher Beschlagtechnik.',
    depth: '65 mm',
    faceWidth: 'From 51 mm',
    uValue: 'Uf down to 1.9 W/(m²K)',
    soundReduction: 'Up to 44 dB (Rw)',
    burglarResistance: 'Up to RC3 (DIN EN 1627)',
    glassThickness: 'Up to 55 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/fenster/Aluminium/aws-65',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/windows/aluminium-/aws-65',
    features: [
      'Ideal for commercial office developments and large-scale residential housing',
      'Slim sightline configurations with inward and outward opening sashes',
      'Certified air permeability class 4 and watertightness class 9A (EN 12208)',
      'Long maintenance intervals and heavy-duty mechanical reliability'
    ]
  },
  {
    id: 'aws-70-hi',
    folder: 'AWS 70 HI',
    name: 'Schüco AWS 70.HI',
    categoryKey: 'windows',
    categoryName: 'Aluminium Windows',
    categoryNameDE: 'Aluminium-Fenster',
    series: 'AWS Series (High Insulation)',
    tagline: 'Versatile high-insulation window system for residential & commercial projects',
    taglineDE: 'Vielseitiges hochwärmegedämmtes Fenstersystem für Wohn- und Objektbau',
    spec: 'High thermal insulation window platform with 70 mm basic depth, providing balanced acoustic, energy, and structural performance with Uf values down to 1.3 W/(m²K).',
    specDE: 'Hochwärmegedämmte Fensterplattform mit 70 mm Bautiefe für ausgewogene Statik-, Akustik- und Energiewerte mit Uf-Werten bis zu 1,3 W/(m²K).',
    depth: '70 mm',
    faceWidth: 'From 51 mm',
    uValue: 'Uf down to 1.3 W/(m²K)',
    soundReduction: 'Up to 46 dB (Rw)',
    burglarResistance: 'Up to RC3 (DIN EN 1627)',
    glassThickness: 'Up to 55 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/fenster/Aluminium/aws-70-hi',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/windows/aluminium-/aws-70-hi',
    features: [
      'Comprehensive profile variety for side-hung, turn-tilt, and double-vent windows',
      'Robust structural profiles supporting oversized floor-to-ceiling glass lights',
      'Integrated burglar resistance up to RC3 with AvanTec SimplySmart system fittings',
      'Complete modular compatibility with Schüco door and façade platforms'
    ]
  },
  {
    id: 'aws-75-si',
    folder: 'AWS 75 SI',
    name: 'Schüco AWS 75.SI+',
    categoryKey: 'windows',
    categoryName: 'Aluminium Windows',
    categoryNameDE: 'Aluminium-Fenster',
    series: 'AWS Series (Super Insulation)',
    tagline: 'Standard-setting energy efficiency and slim profile face widths',
    taglineDE: 'Maßstabsetzende Energieeffizienz bei schmalen Profilansichten',
    spec: 'Benchmark energy-efficient window system with 75 mm basic profile depth, delivering Uf values down to 0.92 W/(m²K), slim sightlines from 51 mm, and superior weather tightness.',
    specDE: 'Erstklassiges Energiespar-Fenstersystem mit 75 mm Bautiefe, Uf-Werten bis zu 0,92 W/(m²K), schmalen Ansichtsbreiten ab 51 mm und höchster Schlagregendichtheit.',
    depth: '75 mm',
    faceWidth: 'From 51 mm',
    uValue: 'Uf down to 0.92 W/(m²K)',
    soundReduction: 'Up to 48 dB (Rw)',
    burglarResistance: 'Up to RC3 (DIN EN 1627)',
    glassThickness: 'Up to 61 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/fenster/Aluminium/aws-75-si-',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/windows/aluminium-/aws-75-si-',
    features: [
      'Optimized thermal break with co-extruded hollow-chamber insulating bars',
      'Concealed AvanTec SimplySmart mechanical hardware or motorized TipTronic drive',
      'Slim profile face widths for maximized daylight entry and solar heat gain',
      'Comprehensive opening options including turn-tilt, side-hung, and bottom-hung'
    ]
  },
  {
    id: 'aws-75-pd',
    folder: 'AWS 75 PD SI',
    name: 'Schüco AWS 75.PD',
    categoryKey: 'windows',
    categoryName: 'Aluminium Windows',
    categoryNameDE: 'Aluminium-Fenster',
    series: 'Panorama Design (Frameless View)',
    tagline: 'Panorama Design window with minimal 35 mm visible sightlines',
    taglineDE: 'Panorama Design Fenster mit minimalen 35 mm Ansichten',
    spec: 'Panorama Design window featuring internal and external flush sightlines, ultra-slim profile face widths down to 35 mm, and seamless wall integration.',
    specDE: 'Panorama Design Fenster mit innen und außen flächenbündigen Ansichten, extrem schmalen Profilansichtsbreiten ab 35 mm und unsichtbarer Baukörperintegration.',
    depth: '75 mm',
    faceWidth: 'From 35 mm',
    uValue: 'Uf down to 1.2 W/(m²K)',
    soundReduction: 'Up to 46 dB (Rw)',
    burglarResistance: 'Up to RC2 (DIN EN 1627)',
    glassThickness: 'Up to 50 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/fenster/Aluminium/aws-75-pd-si',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/windows/aluminium-/aws-75-pd-si',
    features: [
      'Minimalist frame appearance with flush sash integration without visible hardware',
      'Ultra-slim 35 mm face width maximizing architectural transparency',
      'High thermal insulation combined with hidden drainage and concealed handle rosettes',
      'Seamless pairing with Schüco ASE sliding and curtain wall systems'
    ]
  },
  {
    id: 'aws-90-si',
    folder: 'AWS 90 SI',
    name: 'Schüco AWS 90.SI+',
    categoryKey: 'windows',
    categoryName: 'Aluminium Windows',
    categoryNameDE: 'Aluminium-Fenster',
    series: 'AWS Series (Super Insulation)',
    tagline: 'Passive House certified thermal insulation with 90 mm basic depth',
    taglineDE: 'Passivhaus-zertifizierte Wärmedämmung bei 90 mm Bautiefe',
    spec: 'Maximum thermal insulation with 90 mm basic profile depth, meeting Passive House structural certification with Uf values down to 0.71 W/(m²K) and triple glazing up to 68 mm.',
    specDE: 'Höchste Wärmedämmung bei 90 mm Bautiefe mit Passivhaus-Zertifizierung, Uf-Werten bis zu 0,71 W/(m²K) und 3-fach-Verglasungen bis 68 mm Glasdicke.',
    depth: '90 mm',
    faceWidth: 'From 51 mm',
    uValue: 'Uf down to 0.71 W/(m²K)',
    soundReduction: 'Up to 47 dB (Rw)',
    burglarResistance: 'Up to RC3 (DIN EN 1627)',
    glassThickness: 'Up to 68 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/fenster/Aluminium/aws-90-si-',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/windows/aluminium-/aws-90-si-',
    features: [
      'Passive House certified thermal insulation with foam-filled insulating bar zone',
      'Continuous multi-chamber central gasket and optimized co-extruded glass rebate insulation',
      'Burglary resistance up to RC3 with concealed Schüco AvanTec SimplySmart mechanical fittings',
      'Accommodates acoustic triple-glazing packages up to 68 mm thickness'
    ]
  },
  {
    id: 'fws-60-cv',
    folder: 'AWS 60 CV',
    name: 'Schüco FWS 60.CV',
    categoryKey: 'windows',
    categoryName: 'Aluminium Windows',
    categoryNameDE: 'Aluminium-Fenster',
    series: 'Concealed Vent (Façade & Ribbon Window)',
    tagline: 'Concealed vent system for homogeneous, flush ribbon window aesthetics',
    taglineDE: 'Verdeckt liegender Flügel für homogene, flächenbündige Fensterbänder',
    spec: 'Concealed Vent façade ribbon window system where opening elements and fixed lights are visually indistinguishable from the outside with a uniform 60 mm sightline.',
    specDE: 'Concealed Vent Fensterbandsystem: Öffnungsflügel und Festfelder sind von außen optisch ununterscheidbar mit durchgehender 60 mm Ansichtsbreite.',
    depth: '60 mm',
    faceWidth: '60 mm (Concealed Vent)',
    uValue: 'Uf down to 1.5 W/(m²K)',
    soundReduction: 'Up to 45 dB (Rw)',
    burglarResistance: 'Up to RC2 (DIN EN 1627)',
    glassThickness: 'Up to 50 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/fassaden/Aluminium/fws-60-cv',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/facades/aluminium-/fws-60-cv',
    features: [
      'Uniform external sightline of just 60 mm for both fixed lights and opening vents',
      'Seamless integration into floor-to-ceiling ribbon windows and façade fields',
      'Mechatronic TipTronic ventilation actuators concealed within profile cavities',
      'Integrated fall protection safety according to DIN 18008'
    ]
  },

  // =========================================================================
  // 4.2 ALUMINIUM DOORS (/product/doors) - 6 Products (Sliding, Folding, Commercial)
  // =========================================================================
  {
    id: 'as-75-fd',
    folder: 'AS 75 FD',
    name: 'Schüco AD 75 FD',
    categoryKey: 'doors',
    categoryName: 'Aluminium Doors',
    categoryNameDE: 'Aluminium-Türen',
    series: 'Folding Door Platform',
    tagline: 'Versatile folding door system for residential terraces & hospitality patios',
    taglineDE: 'Vielseitiges Falttürsystem für Wohnbalkone, Terrassen und Gastronomie',
    spec: 'High-performance folding sliding system with 75 mm depth, supporting leaf heights up to 3000 mm and 150 kg per vent with flat barrier-free threshold.',
    specDE: 'Leistungsstarkes Faltschiebesystem mit 75 mm Bautiefe für Flügelhöhen bis 3000 mm, 150 kg Flügelgewicht und flacher, barrierefreier Schwelle.',
    depth: '75 mm',
    faceWidth: '90 mm (Slim Joint)',
    uValue: 'Uw down to 1.1 W/(m²K)',
    soundReduction: 'Up to 41 dB (Rw)',
    burglarResistance: 'Up to RC2 (DIN EN 1627)',
    glassThickness: 'Up to 53 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/schiebesysteme/Aluminium/as-fd-75',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/sliding-systems/aluminium-/as-fd-75',
    features: [
      'Leaf heights up to 3000 mm with slim frame face widths of 90 mm',
      'Integrated turn-tilt pass door for daily pedestrian entry without opening full fold',
      'Robust structural profiles tested for heavy wind load exposures',
      'Available with flush floor track for zero-barrier living'
    ]
  },
  {
    id: 'as-90-fd',
    folder: 'AS 90 FD',
    name: 'Schüco AD 90 FD',
    categoryKey: 'doors',
    categoryName: 'Aluminium Doors',
    categoryNameDE: 'Aluminium-Türen',
    series: 'Folding Door Platform (Super Insulation)',
    tagline: 'Maximum thermal insulation folding door system for 100% full-width openings',
    taglineDE: 'Höchstwärmegedämmtes Falttürsystem für 100%ige Raumöffnungen',
    spec: 'Super-insulated folding door system with 90 mm profile depth, providing 90 mm narrow sightlines, Uw values down to 0.88 W/(m²K), and integrated pedestrian pass door.',
    specDE: 'Hochwärmegedämmtes Falttürsystem mit 90 mm Bautiefe, schlanken 90 mm Ansichten, Uw-Werten bis zu 0,88 W/(m²K) und integrierter Drehflügel-Durchgangstür.',
    depth: '90 mm',
    faceWidth: '90 mm (Slim Joint)',
    uValue: 'Uw down to 0.88 W/(m²K)',
    soundReduction: 'Up to 43 dB (Rw)',
    burglarResistance: 'Up to RC2 (DIN EN 1627)',
    glassThickness: 'Up to 68 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/schiebesysteme/Aluminium/as-fd-90-hi',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/sliding-systems/aluminium-/as-fd-90-hi',
    features: [
      'Folds compactly to the inside or outside in multiple stack configurations',
      'Flat floor threshold for seamless barrier-free accessibility',
      'Smooth ball-bearing stainless steel roller tracks for effortless glide',
      'Weather-tight multi-layer gasket seals against driving rain'
    ]
  },
  {
    id: 'ase-80-hi',
    folder: 'ASE80',
    name: 'Schüco ASE 80.HI',
    categoryKey: 'doors',
    categoryName: 'Aluminium Doors',
    categoryNameDE: 'Aluminium-Türen',
    series: 'ASE Platform (High Insulation Lift-and-Slide)',
    tagline: 'High-insulation lift-and-slide system up to Passive House level (600 kg sashes)',
    taglineDE: 'Hochwärmegedämmtes Hebeschiebesystem bis Passivhaus-Niveau (600 kg Flügel)',
    spec: 'Modular sliding and lift-and-slide system with 80 mm profile depth, delivering Uw values down to 0.85 W/(m²K), SmartStop/SmartClose soft dampers, and 600 kg vent capacities.',
    specDE: 'Modulares Schiebe- und Hebeschiebesystem mit 80 mm Bautiefe, Uw-Werten bis zu 0,85 W/(m²K), SmartStop/SmartClose Dämpfung und Flügelgewichten bis 600 kg.',
    depth: '80 mm',
    faceWidth: 'From 40 mm (Slim Interlock)',
    uValue: 'Uw down to 0.85 W/(m²K)',
    soundReduction: 'Up to 45 dB (Rw)',
    burglarResistance: 'Up to RC2 (DIN EN 1627)',
    glassThickness: 'Up to 60 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/schiebesysteme/Aluminium/ase-80-hi',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/sliding-systems/aluminium-/ase-80-hi',
    features: [
      'Modular system platform supporting double and triple track configurations',
      'Schüco SmartStop and SmartClose dampers for soft and safe sash operation',
      'Fully automated mechatronic drive via Schüco TipTronic integration',
      'Zero-threshold flat accessibility threshold conforming to DIN 18040'
    ]
  },
  {
    id: 'ase-60',
    folder: 'ASE60',
    name: 'Schüco ASE 60',
    categoryKey: 'doors',
    categoryName: 'Aluminium Doors',
    categoryNameDE: 'Aluminium-Türen',
    series: 'ASE Platform (Modular Sliding)',
    tagline: 'Modular sliding and lift-and-slide system with narrow 40 mm interlock',
    taglineDE: 'Modulares Schiebe- und Hebeschiebesystem mit schmaler 40 mm Mittelpartie',
    spec: 'Modular sliding platform with 60 mm basic depth, providing Uw values down to 1.1 W/(m²K), smooth stainless roller carriages, and flexible 1, 2, or 3 track options.',
    specDE: 'Modulares Schiebesystem mit 60 mm Bautiefe, Uw-Werten bis zu 1,1 W/(m²K), leichtgängigen Edelstahl-Laufwagen und flexiblen 1-, 2- oder 3-gleisigen Blendrahmen.',
    depth: '60 mm',
    faceWidth: 'From 40 mm',
    uValue: 'Uw down to 1.1 W/(m²K)',
    soundReduction: 'Up to 42 dB (Rw)',
    burglarResistance: 'Up to RC2 (DIN EN 1627)',
    glassThickness: 'Up to 40 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/schiebesysteme/Aluminium/ase-60',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/sliding-systems/aluminium-/ase-60',
    features: [
      'Slim sightlines with narrow interlocking profiles for bright modern interiors',
      'Smooth sliding roller carriage technology for effortless manual movement',
      'Broad selection of single, double, and triple track outer frames',
      'Concealed drainage channels and superior weather tightness'
    ]
  },
  {
    id: 'as-pd-75-hi',
    folder: 'AS PD 75 HI',
    name: 'Schüco AS PD 75.HI',
    categoryKey: 'doors',
    categoryName: 'Aluminium Doors',
    categoryNameDE: 'Aluminium-Türen',
    series: 'Panorama Design (Performance / Access Line)',
    tagline: 'High-end Panorama Design with dynamic flush threshold & TipTronic motor',
    taglineDE: 'High-End Panorama Design mit dynamischer Nullschwelle & TipTronic-Antrieb',
    spec: 'Luxury Panorama Design sliding system featuring seamless flush wall/ceiling embedding, dynamic cover threshold, concealed motorization, and WoodDesign option.',
    specDE: 'Luxus Panorama Design Schiebesystem mit vollständiger Baukörperintegration, dynamischer Nullschwelle, verdecktem TipTronic-Antrieb und WoodDesign-Option.',
    depth: '75 mm',
    faceWidth: '35 mm (Central Interlock)',
    uValue: 'Uw down to 0.90 W/(m²K)',
    soundReduction: 'Up to 44 dB (Rw)',
    burglarResistance: 'Up to RC3 (DIN EN 1627)',
    glassThickness: 'Up to 60 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/schiebesysteme/Aluminium/as-pd-75-hi-performance-line',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/sliding-systems/aluminium-/as-pd-75-hi-performance-line',
    features: [
      'Completely flush floor line with integrated drainage channels and dynamic cover profile',
      'Motorized opening and closing controlled via smartphone app or wall switch (TipTronic)',
      'Concealed locking integrated invisibly inside the top track and frame',
      'Expansive structural glass panels with maximum transparency and RC3 security'
    ]
  },
  {
    id: 'ase-67-pd',
    folder: 'ASE 67 PD',
    name: 'Schüco ASE 67 PD',
    categoryKey: 'doors',
    categoryName: 'Aluminium Doors',
    categoryNameDE: 'Aluminium-Türen',
    series: 'Panorama Design (Concealed Outer Frame)',
    tagline: 'Minimalist sliding door with 31 mm interlock and fully concealed frame',
    taglineDE: 'Minimalistische Schiebetür mit 31 mm Verhakung und verdecktem Rahmen',
    spec: 'Ultra-minimalist Panorama Design sliding system with 31 mm central interlock, fully concealed outer frame in walls/floors, and level-ground barrier-free threshold.',
    specDE: 'Ultra-minimalistisches Panorama Design Schiebesystem mit 31 mm schmalem Verhakungsbereich, vollständig verdecktem Blendrahmen und barrierefreier Nullschwelle.',
    depth: '67 mm',
    faceWidth: '31 mm (Central Interlock)',
    uValue: 'Uw down to 0.99 W/(m²K)',
    soundReduction: 'Up to 44 dB (Rw)',
    burglarResistance: 'Up to RC2 (DIN EN 1627)',
    glassThickness: 'Up to 49 mm (Triple Glazing)',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/schiebesysteme/Aluminium/ase-67-pd',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/sliding-systems/aluminium-/ase-67-pd',
    features: [
      'Continuous 31 mm narrow central interlock section for uninterrupted panoramic views',
      'Level ground threshold with barrier-free flush transition between inside and outside',
      'Sash dimensions up to 3200 x 3000 mm and weights up to 400 kg',
      'Concealed locking mechanism and motorized e-slide integration option'
    ]
  },

  // =========================================================================
  // 4.3 CURTAIN WALL & FAÇADE SYSTEMS (/product/facades) - 8 Products
  // =========================================================================
  {
    id: 'af-udc-80',
    folder: 'AF UDC 80',
    name: 'Schüco AF UDC 80',
    categoryKey: 'facades',
    categoryName: 'Curtain Wall & Façade Systems',
    categoryNameDE: 'Vorhang- & Elementfassaden',
    series: 'UDC Platform (Unitized Dynamic Construction)',
    tagline: 'Unitized Dynamic Construction façade platform with 80 mm profile face',
    taglineDE: 'Elementfassaden-Plattform mit 80 mm Ansichtsbreite',
    spec: 'Unitized Dynamic Construction system offering maximum freedom in architectonic design, thermal performance down to Ucw 0.80 W/(m²K), and integrated sun-shading modules.',
    specDE: 'Unitized Dynamic Construction System: Maximale gestalterische Freiheit, exzellente Dämmung bis Ucw 0,80 W/(m²K) und integrierbare Sonnenschutzmodule.',
    depth: '80 mm',
    faceWidth: '80 mm',
    uValue: 'Ucw down to 0.80 W/(m²K)',
    soundReduction: 'Up to 53 dB (Rw)',
    burglarResistance: 'Up to RC3 (DIN EN 1627)',
    glassThickness: 'Up to 60 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/fassaden/Aluminium/af-udc-80',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/facades/aluminium-/af-udc-80',
    features: [
      'Scalable unitized modular platform for landmark commercial towers',
      'Supports horizontal and vertical framing accents or staggered 3D panel designs',
      'Pre-glazed under clean factory conditions with high airtightness membranes',
      'Direct integration of automated window vents and sun protection'
    ]
  },
  {
    id: 'af-udc-80-cv',
    folder: 'AF UDC 80.CV',
    name: 'Schüco AF UDC 80.CV',
    categoryKey: 'facades',
    categoryName: 'Curtain Wall & Façade Systems',
    categoryNameDE: 'Vorhang- & Elementfassaden',
    series: 'UDC Platform (Concealed Vent)',
    tagline: 'Unitized façade with concealed opening vents and homogeneous sightline',
    taglineDE: 'Elementfassade mit unsichtbar integrierten Öffnungsflügeln',
    spec: 'Unitized façade featuring concealed parallel-opening or top-hung vents that blend seamlessly into the grid without visible sash frames at 80 mm basic depth.',
    specDE: 'Elementfassade mit verdeckt liegenden Senkklapp- oder Parallel-Ausstellflügeln ohne sichtbare Flügelrahmen bei 80 mm Bautiefe.',
    depth: '80 mm',
    faceWidth: '80 mm (Concealed Vent)',
    uValue: 'Ucw down to 0.85 W/(m²K)',
    soundReduction: 'Up to 52 dB (Rw)',
    burglarResistance: 'Up to RC2 (DIN EN 1627)',
    glassThickness: 'Up to 52 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/fassaden/Aluminium/af-udc-80-cv',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/facades/aluminium-/af-udc-80-cv',
    features: [
      'Homogeneous exterior appearance for opening vents and fixed glazing',
      'Motorized mechatronic actuators concealed within profile cavities',
      'High wind load resistance and weather sealing tested for skyscraper heights',
      'Modular offsite assembly for rapid floor-by-floor installation'
    ]
  },
  {
    id: 'af-udc-80-sg',
    folder: 'AF UDC 80.SG',
    name: 'Schüco AF UDC 80.SG',
    categoryKey: 'facades',
    categoryName: 'Curtain Wall & Façade Systems',
    categoryNameDE: 'Vorhang- & Elementfassaden',
    series: 'UDC Platform (Unitized Structural Glazing)',
    tagline: 'All-glass unitized façade for iconic architectural envelopes',
    taglineDE: 'Ganzglas-Elementfassade für markante Architekturhüllen',
    spec: 'Unitized Structural Glazing façade delivering sleek all-glass planar façades with flush silicone joints, fabricated as pre-glazed skyscraper units.',
    specDE: 'Ganzglas-Elementfassade für ebene Glasfassaden mit Silikonfugen, vorgefertigt als hochpräzise Hochhauselemente mit Ucw-Werten bis zu 0,85 W/(m²K).',
    depth: '80 mm',
    faceWidth: 'All-Glass (Exterior) / 80 mm (Unit Frame)',
    uValue: 'Ucw down to 0.85 W/(m²K)',
    soundReduction: 'Up to 52 dB (Rw)',
    burglarResistance: 'Up to RC3 (DIN EN 1627)',
    glassThickness: 'Up to 60 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/fassaden/Aluminium/af-udc-80-sg',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/facades/aluminium-/af-udc-80-sg',
    features: [
      'Full glass curtain wall exterior with concealed mechanical retention',
      'Offsite unitization delivering millimeter precision and zero on-site sealant curing delays',
      'Tested to international seismic, hurricane, and acoustic standards',
      'Compatible with motorized all-glass outward opening vents'
    ]
  },
  {
    id: 'custom-unitized',
    folder: 'Custom Unitized System',
    name: 'Custom Unitized System',
    nameDE: 'Elementfassaden-Sonderkonstruktion',
    categoryKey: 'facades',
    categoryName: 'Curtain Wall & Façade Systems',
    categoryNameDE: 'Vorhang- & Elementfassaden',
    series: 'Bespoke Skyscraper Unitized Façades',
    isCustom: true,
    tagline: 'Tailor-made prefabricated unitized curtain wall modules engineered for complex skyscraper envelopes.',
    taglineDE: 'Maßgeschneiderte, werkseitig vorgefertigte Elementfassaden-Module für anspruchsvolle Hochhausarchitektur.',
    spec: 'Custom-engineered prefabricated unitized facade modules developed specifically for high-rise commercial architecture and complex 3D building envelopes. Each module is fully assembled, glazed, and sealed offsite under strict factory conditions for rapid crane-assisted installation without external scaffolding. Profile depths, split-mullion interlocking joints, thermal barriers, and integrated ventilation elements are custom-developed in close collaboration with architectural project teams.',
    specDE: 'Projektspezifisch entwickelte, werkseitig vorgefertigte Elementfassaden-Module für anspruchsvolle Hochbauten und komplexe 3D-Gebäudegeometrien. Jedes Element wird komplett im Werk vormontiert, verglast und abgedichtet – für eine schnelle, kranunterstützte Montage ohne Außengerüst. Profilgeometrien, Kopplungsfugen (Split-Mullion), thermische Trennung und integrierte Öffnungselemente werden in direkter ingenieurtechnischer Zusammenarbeit mit Planern und Kunden abgestimmt.',
    depth: null,
    faceWidth: null,
    uValue: null,
    soundReduction: null,
    burglarResistance: null,
    glassThickness: null,
    customSpecNote: 'Module dimensions, interlocking profile geometries, wind-load structural engineering, and acoustic requirements are custom-engineered per project request.',
    customSpecNoteDE: 'Modulabmessungen, Kopplungsprofil-Geometrien, statische Windlastberechnungen und Schallschutzanforderungen werden auftragsbezogen nach Projektanforderung abgestimmt.',
    schuecoUrlDE: null,
    schuecoUrlEN: null,
    features: [
      '100% offsite pre-fabrication with factory-installed high-performance triple glazing, gaskets, and thermal insulation',
      'Scaffold-free floor-by-floor crane installation enabling dramatically shortened overall construction timelines',
      'Bespoke interlocking split-mullion extrusion dies tailored to project structural and architectural demands',
      'Engineered for high wind pressures, dynamic building movements, seismic drift, and acoustic damping'
    ],
    featuresDE: [
      '100% werkseitige Vorfertigung mit montagefertig eingesetzten 3-fach-Isoliergläsern, Dichtungen und Dämmzonen',
      'Gerüstlose geschossweise Kranmontage für drastisch verkürzte Rohbau- und Bauzeiten',
      'Individuelle Kopplungsprofile und Sonderpresswerkzeuge, exakt abgestimmt auf Statik und architektonische Vision',
      'Geprüft für extreme Windlasten, dynamische Bauwerksbewegungen, Erdbebenanforderungen und hohen Schallschutz'
    ]
  },
  {
    id: 'fws-50',
    folder: 'FWS 50',
    name: 'Schüco FWS 50',
    categoryKey: 'facades',
    categoryName: 'Curtain Wall & Façade Systems',
    categoryNameDE: 'Vorhang- & Elementfassaden',
    series: 'FWS Platform (50 mm Mullion-Transom)',
    tagline: 'Classic 50 mm mullion-transom façade with Passive House certification',
    taglineDE: 'Klassische 50 mm Pfosten-Riegel-Fassade mit Passivhaus-Zertifikat',
    spec: '50 mm slim profile face width supporting heavy triple glazing loads up to 1000 kg with Passive House certified Uf values down to 0.70 W/(m²K) and skylight capability.',
    specDE: '50 mm schmale Pfosten-Riegel-Fassade für schwere 3-fach-Verglasungen bis 1000 kg mit Passivhaus-Zertifizierung (Uf bis 0,70 W/(m²K)) und Lichtdach-Eignung.',
    depth: '50 - 250 mm',
    faceWidth: '50 mm',
    uValue: 'Uf down to 0.70 W/(m²K)',
    soundReduction: 'Up to 52 dB (Rw)',
    burglarResistance: 'Up to RC3 (DIN EN 1627)',
    glassThickness: 'Up to 64 mm (1000 kg glass weight)',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/fassaden/Aluminium/fws-50',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/facades/aluminium-/fws-50',
    features: [
      'Comprehensive system for high-rise commercial structures and skylight glass roofs',
      'Integration of opening vents including projected top-hung and parallel-opening sashes',
      'Tested acoustic and wind resistance up to 3000 Pa',
      'Supports BIPV building-integrated photovoltaic glass modules'
    ]
  },
  {
    id: 'fws-60',
    folder: 'FWS 60',
    name: 'Schüco FWS 60',
    categoryKey: 'facades',
    categoryName: 'Curtain Wall & Façade Systems',
    categoryNameDE: 'Vorhang- & Elementfassaden',
    series: 'FWS Platform (60 mm High-Load)',
    tagline: '60 mm mullion-transom system for extra-large structural grid spans (1080 kg glass)',
    taglineDE: '60 mm Pfosten-Riegel-System für extreme statische Rastermaße (1080 kg Glas)',
    spec: 'High-load mullion-transom façade system engineered for immense structural span heights, oversized glass panes up to 1080 kg, and Uf values down to 0.70 W/(m²K).',
    specDE: 'Hochbelastbare Pfosten-Riegel-Konstruktion für extreme Spannweiten, übergroße Glasscheiben bis 1080 kg und Uf-Werte bis 0,70 W/(m²K) mit Passivhaus-Zertifikat.',
    depth: '60 - 250 mm',
    faceWidth: '60 mm',
    uValue: 'Uf down to 0.70 W/(m²K)',
    soundReduction: 'Up to 53 dB (Rw)',
    burglarResistance: 'Up to RC3 (DIN EN 1627)',
    glassThickness: 'Up to 64 mm (1080 kg glass weight)',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/fassaden/Aluminium/fws-60',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/facades/aluminium-/fws-60',
    features: [
      '60 mm profile face width providing massive moment of inertia for multi-storey spans',
      'Accommodates glass weights up to 1080 kg per transom element',
      'Passive House certified thermal insulation with SI isolators',
      'Easy combination with Schüco AWS windows and ADS heavy-duty doors'
    ]
  },
  {
    id: 'fws-50-sg',
    folder: 'FWS 50.SG',
    name: 'Schüco FWS 50.SG',
    categoryKey: 'facades',
    categoryName: 'Curtain Wall & Façade Systems',
    categoryNameDE: 'Vorhang- & Elementfassaden',
    series: 'Structural Glazing (All-Glass)',
    tagline: 'Structural Glazing all-glass appearance with flush silicone jointing',
    taglineDE: 'Structural Glazing Ganzglas-Fassade mit flächenbündiger Fuge',
    spec: 'Structural Glazing façade delivering an uninterrupted all-glass aesthetic with flush silicone jointing, 50 mm internal mullions, and Uf values down to 0.90 W/(m²K).',
    specDE: 'Structural Glazing Fassade für eine ununterbrochene Ganzglas-Optik mit flächenbündigen Silikonfugen, 50 mm tragenden Innenprofilen und Uf-Werten bis 0,90 W/(m²K).',
    depth: '50 - 250 mm',
    faceWidth: '50 mm (Internal) / All-Glass (Exterior)',
    uValue: 'Uf down to 0.90 W/(m²K)',
    soundReduction: 'Up to 50 dB (Rw)',
    burglarResistance: 'Up to RC2 (DIN EN 1627)',
    glassThickness: 'Up to 52 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/fassaden/Aluminium/fws-50-sg',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/facades/aluminium-/fws-50-sg',
    features: [
      'All-glass external appearance with subtle slender joint lines',
      'Concealed integration of insert units (projected top-hung windows)',
      'High thermal break engineering for large glass pane fields',
      'Certified resistance against hurricane wind pressure and seismic movement'
    ]
  },
  {
    id: 'fws-60-sg',
    folder: 'FWS 60.SG',
    name: 'Schüco FWS 60.SG',
    categoryKey: 'facades',
    categoryName: 'Curtain Wall & Façade Systems',
    categoryNameDE: 'Vorhang- & Elementfassaden',
    series: 'Structural Glazing (60 mm High-Load)',
    tagline: '60 mm Structural Glazing façade for high-load architectural envelopes',
    taglineDE: '60 mm Structural Glazing Fassade für hochbelastbare Gebäudehüllen',
    spec: 'Structural Glazing all-glass façade system with 60 mm internal load-bearing mullions, offering maximum transparency with extreme load resistance up to RC2.',
    specDE: 'Structural Glazing Ganzglas-Fassadensystem mit 60 mm tragenden Innenprofilen für maximale Glastransparenz bei hoher Steifigkeit und RC2-Sicherheit.',
    depth: '60 - 250 mm',
    faceWidth: '60 mm (Internal) / All-Glass (Exterior)',
    uValue: 'Uf down to 0.90 W/(m²K)',
    soundReduction: 'Up to 52 dB (Rw)',
    burglarResistance: 'Up to RC2 (DIN EN 1627)',
    glassThickness: 'Up to 52 mm',
    schuecoUrlDE: 'https://www.schueco.com/de/architekten/produkte/fassaden/Aluminium/fws-60-sg',
    schuecoUrlEN: 'https://www.schueco.com/de-en/architects/products/facades/aluminium-/fws-60-sg',
    features: [
      'All-glass external appearance with silicone weather seals or semi-structural cover caps',
      'High load capacity for large acoustic triple-glazing panes',
      'Concealed integration of automated ventilation inserts',
      'Factory pre-fabrication options for rapid site mounting'
    ]
  },
  {
    id: 'ucc-65-sg',
    folder: 'UCC 65 SG',
    name: 'Schüco UCC 65 SG',
    categoryKey: 'facades',
    categoryName: 'Curtain Wall & Façade Systems',
    categoryNameDE: 'Vorhang- & Elementfassaden',
    series: 'Unitized Custom Construction (Structural Glazing)',
    tagline: 'High-performance unitized structural glazing façade system for fast, weather-independent installation',
    taglineDE: 'Hochleistungsfähige Elementfassade mit Ganzglas-Optik (SG) für schnelle und witterungsunabhängige Montage',
    spec: 'The Schüco UCC 65 SG (Unitised Customised Construction) combines the expansive, all-glass appearance of a structural glazing façade on the exterior with narrow interior face widths of 65 mm. As a unitised modular system, large-format panels are pre-assembled and glazed offsite in factory-controlled conditions, drastically reducing installation time on-site and eliminating external scaffolding requirements. Tested to comply with EN and ASTM standards, it seamlessly integrates large insert units like Schüco AWS 114 / AWS 114 SG with vent weights up to 250 kg.',
    specDE: 'Die Schüco UCC 65 SG (Unitised Customised Construction) vereint die repräsentative Ganzglas-Optik einer Structural Glazing-Fassade auf der Außenseite mit filigranen 65 mm Ansichtsbreiten im Innenbereich. Als modular aufgebautes Elementfassadensystem werden die Bauelemente witterungsunabhängig im Werk vorgefertigt und verglast, was die Bauzeit vor Ort drastisch verkürzt und den Gerüstaufwand minimiert. Geprüft nach europäischen und amerikanischen Normen (EN & ASTM) ermöglicht das System die nahtlose Integration großformatiger Einsatzelemente wie Schüco AWS 114 / AWS 114 SG bis 250 kg Flügelgewicht.',
    depth: '125 mm – 175 mm',
    faceWidth: '65 mm (Internal) / All-Glass (Exterior)',
    uValue: 'Uf from 2.4 to 2.7 W/(m²K)',
    soundReduction: 'Up to 47 dB (Rw)',
    burglarResistance: 'Up to RC2 (DIN EN 1627)',
    schuecoUrlDE: 'https://alugp.com/de/schueco-ucc-65-sg/',
    schuecoUrlEN: 'https://alugp.com/schueco-ucc-65-sg/',
    features: [
      'Modular prefabrication for rapid, scaffolding-free crane installation on high-rise structures',
      'Exterior structural silicone flush glazing creating an uninterrupted glass curtain envelope',
      'Slim 65 mm interior sightline maximizing architectural openness and natural daylighting',
      'Integration of motorized or manual Schüco AWS 114 projected top-hung and parallel-opening vents',
      'Tested and certified to EN and ASTM building envelope structural, air, and water tightness standards'
    ],
    featuresDE: [
      'Werkseitige Vorfertigung für schnelle, gerüstlose Kranmontage im Geschoss- und Hochhausbau',
      'Außenbündige Structural-Glazing-Verglasung für eine homogene, unterbrechungsfreie Glasarchitektur',
      'Filigrane 65 mm Innenansichtsbreite für maximale Transparenz und optimalen Tageslichteinfall',
      'Voll integrierbare Schüco AWS 114 Senkklapp- oder Parallel-Ausstell-Fenster bis 250 kg Flügelgewicht',
      'Geprüfte Systemqualität nach europäischen und internationalen Baustandards (EN & ASTM)'
    ]
  },

  // =========================================================================
  // 4.4 CUSTOMIZED ALUMINIUM SOLUTIONS (/product/custom) - 4 Products
  // =========================================================================
  {
    id: 'aluminum-sheet-metal',
    folder: 'Aluminum Sheet Metal',
    name: 'Aluminium Sheet Metal',
    nameDE: 'Aluminium-Blechpaneele',
    categoryKey: 'custom',
    categoryName: 'Customized Aluminium Solutions',
    categoryNameDE: 'Maßgeschneiderte Sonderlösungen',
    series: 'Bespoke Metal Fabrication',
    isCustom: true,
    tagline: 'Precision solid aluminum sheet solutions crafted from 2 mm and 3 mm sheets, custom bent and fabricated for modern architectural envelopes.',
    taglineDE: 'Gefertigt aus hochwertigen 2 mm und 3 mm starken Aluminiumblechen, präzise gebogen und bearbeitet für anspruchsvolle Fassaden.',
    spec: 'Our aluminum cladding solutions are crafted from high-quality 2 mm and 3 mm solid aluminum sheets, precisely bent and fabricated to meet the demands of modern architecture and functional detailing. Whether applied as façade cladding, soffits, reveals, sunshades, column wraps, or feature elements, these custom-formed components offer limitless design flexibility and long-term performance. Engineered for exterior and interior use, aluminum cladding is lightweight, corrosion-resistant, and highly adaptable—making it the material of choice for bold architectural statements and seamless system integration.',
    specDE: 'Unsere Aluminiumverkleidungssysteme werden aus hochwertigen 2 mm und 3 mm starken Aluminiumblechen gefertigt. Jedes Element wird präzise gebogen und bearbeitet, um den Anforderungen moderner Architektur und funktionaler Details gerecht zu werden. Ob als Fassadenverkleidung, Untersicht, Laibung, Sonnenschutz, Säulenverkleidung oder architektonisches Akzentelement – diese individuell geformten Komponenten bieten nahezu unbegrenzte Gestaltungsfreiheit und eine dauerhaft hohe Leistungsfähigkeit sowohl im Außen- als auch im Innenbereich.',
    depth: null,
    faceWidth: null,
    uValue: null,
    soundReduction: null,
    burglarResistance: null,
    glassThickness: null,
    customSpecNote: 'Available in 2 mm & 3 mm thicknesses. Custom bending geometries, finishes (powder-coated, anodized, pre-painted RAL), and perforation patterns engineered per request.',
    customSpecNoteDE: 'In 2 mm und 3 mm Materialstärke lieferbar. Individuelle Kantgeometrien, Oberflächen (Pulverbeschichtung, Eloxal, RAL-Farben) und Lochbilder auf Anfrage.',
    schuecoUrlDE: null,
    schuecoUrlEN: null,
    features: [
      'Material Thickness Options: 2 mm and 3 mm solid architectural aluminum sheets',
      'Precision Bending: Custom-formed panels shaped to your exact project specifications',
      'Versatile Applications: Suitable for façades, soffits, beams, bulkheads, fins, reveals, and column wraps',
      'Surface Finishes: Available in powder-coated, anodized, or pre-painted finishes across the full RAL range',
      'Durable & Lightweight: Easy to handle and install while offering long-term resistance to corrosion and UV exposure',
      'Ventilation & Perforation: Panels can include custom perforations or cutouts for airflow, acoustics, or decorative effect'
    ],
    featuresDE: [
      'Materialstärken: 2 mm und 3 mm massive Aluminiumbleche für höchste Eigensteifigkeit',
      'Präzisionsbiegen: Individuell geformte Paneele nach exakten Projektspezifikationen',
      'Vielseitige Anwendungen: Geeignet für Fassaden, Untersichten, Träger, Lamellen, Laibungen und Säulen',
      'Oberflächenvarianten: Pulverbeschichtet, eloxiert oder vorlackiert im gesamten RAL-Farbspektrum',
      'Leicht und langlebig: Montagefreundlich mit dauerhaftem Schutz gegen Korrosion und UV-Strahlung',
      'Optionale Perforationen: Individuelle Ausschnitte und Lochbilder für Belüftung, Akustik oder dekorative Effekte'
    ]
  },
  {
    id: 'aluminum-composite-panels',
    folder: 'Aluminum Composite Panels',
    name: 'Aluminium Composite Panel',
    nameDE: 'Aluminium-Verbundplatte (ACM)',
    categoryKey: 'custom',
    categoryName: 'Customized Aluminium Solutions',
    categoryNameDE: 'Maßgeschneiderte Sonderlösungen',
    series: 'Bespoke Cladding Systems',
    isCustom: true,
    tagline: 'Integrated ACM panel cladding systems with engineered subframes for modern building envelopes.',
    taglineDE: 'Integrierte Aluminium-Verbundplattensysteme (ACM) mit maßgeschneiderten Unterkonstruktionen für moderne Gebäudehüllen.',
    spec: 'Our Aluminum Composite Material (ACM) cladding systems offer a complete, integrated solution for modern building envelopes. Manufactured in-house, both the ACM panels and the aluminum subframe systems are engineered for precision, performance, and design flexibility. Whether you choose a wet-sealed configuration or a dry-joint system, we provide a durable and aesthetically refined façade solution tailored to your project’s needs. Ideal for both new construction and renovations, our ACM systems combine lightweight construction with high structural integrity and excellent weather resistance—backed by streamlined production and consistent quality.',
    specDE: 'Unsere Aluminium-Verbundplatten-Fassadensysteme (ACM) bieten eine vollständige, integrierte Lösung für moderne Gebäudehüllen. Sowohl die ACM-Paneele als auch die Aluminium-Unterkonstruktionen werden für höchste Präzision, Leistungsfähigkeit und Gestaltungsflexibilität entwickelt. Ob als nassversiegelte Variante oder als hinterlüftetes Trockenfugensystem – wir liefern langlebige und ästhetisch anspruchsvolle Fassadenlösungen. Ideal für Neubau und Sanierung, verbinden unsere ACM-Systeme Leichtbauweise mit hoher struktureller Festigkeit und hervorragender Witterungsbeständigkeit.',
    depth: null,
    faceWidth: null,
    uValue: null,
    soundReduction: null,
    burglarResistance: null,
    glassThickness: null,
    customSpecNote: 'Typically 4 mm panel thickness with 0.5 mm skin sheets. Wet-sealed or ventilated dry-joint substructure systems engineered per request.',
    customSpecNoteDE: 'Typischerweise 4 mm Plattenstärke mit 0,5 mm Deckschichten. Nassversiegelte oder hinterlüftete Trockenfugen-Unterkonstruktionen auf Anfrage.',
    schuecoUrlDE: null,
    schuecoUrlEN: null,
    features: [
      'In-House Production: Full control over ACM panel fabrication and subframe manufacturing ensures speed and quality consistency',
      'Wet or Dry Joint Systems: Choose between silicone-sealed panels for a smooth look or open-joint express lines for clean, ventilated façades',
      'Wide Range of Finishes: Available in solid colors, metallics, brushed effects, and custom architectural coatings',
      'Lightweight & Rigid: ACM panels combine a durable aluminum surface with a fire-retardant mineral core for optimal performance',
      'High Flatness & Flexibility: Ideal for large-format planar panels and complex 3D façade geometries',
      'Full System Integration: Subframes engineered for fast installation, accurate alignment, and structural compatibility'
    ],
    featuresDE: [
      'Hauseigene Fertigung: Volle Kontrolle über ACM-Plattenzuschnitt und Unterkonstruktion für maximale Präzision und Qualität',
      'Nass- oder Trockenfugensysteme: Wahl zwischen versiegelten Fugen oder hinterlüfteten offenen Fugen mit klaren Schattenfugen',
      'Breites Oberflächenspektrum: Erhältlich in Unifarben, Metallic-Tönen, gebürsteten Effekten und individuellen Beschichtungen',
      'Leicht & extrem biegesteif: Aluminium-Deckschichten mit schwer entflammbarem mineralischem Kern für optimale Statik',
      'Hohe Planheit & Formbarkeit: Perfekt geeignet für großformatige Fassadenkassetten und anspruchsvolle 3D-Formen',
      'Komplette Systemintegration: Statisch bemessene Unterkonstruktionen für zügige Montage und exakte Justierung'
    ]
  },
  {
    id: 'active-louvers',
    folder: 'Active Louver',
    name: 'Active Louver Systems',
    nameDE: 'Verstellbare Lamellensysteme',
    categoryKey: 'custom',
    categoryName: 'Customized Aluminium Solutions',
    categoryNameDE: 'Maßgeschneiderte Sonderlösungen',
    series: 'Dynamic Solar Shading & Ventilation',
    isCustom: true,
    tagline: 'Engineered adjustable louver systems providing active solar shading, natural ventilation, and building energy efficiency.',
    taglineDE: 'Funktionale, verstellbare Lamellensysteme für wirksamen Sonnenschutz, geregelte Lüftung und optimierte Energieeffizienz.',
    spec: 'Engineered for high functionality and environmental performance, our active louver systems combine adjustable aluminium blades with manual or motorized building automation controls. Designed to actively manage solar heat gain, glare, and natural airflow, these systems significantly reduce HVAC cooling loads while contributing to building sustainability standards (DGNB, LEED, BREEAM). Profiles and brackets are custom-engineered for vertical, horizontal, or projected facade integration.',
    specDE: 'Unsere aktiven Lamellensysteme verbinden funktionale Raffinesse mit energetischer Effizienz. Die verstellbaren Aluminiumlamellen können manuell oder über moderne Gebäudeleittechnik motorisch gesteuert werden. Sie regulieren solare Wärmeeinträge, Blendschutz und natürliche Belüftung, senken nachhaltig Kühllasten und unterstützen Zertifizierungen nach DGNB, LEED und BREEAM. Profile und Unterkonstruktionen werden exakt für vertikale, horizontale oder auskragende Fassadenanwendungen projektspezifisch gefertigt.',
    depth: null,
    faceWidth: null,
    uValue: null,
    soundReduction: null,
    burglarResistance: null,
    glassThickness: null,
    customSpecNote: 'Blade profiles from 100 mm up to 450 mm. Manual, mechanical, or BMS-integrated motorized actuators with wind/sun automation sensors.',
    customSpecNoteDE: 'Lamellenbreiten von 100 mm bis 450 mm lieferbar. Manuelle oder GLT-integrierte motorische Antriebe mit Wind- und Sonnenwächtern.',
    schuecoUrlDE: null,
    schuecoUrlEN: null,
    features: [
      'Dynamic solar shading reducing building cooling demand by up to 35%',
      'Integrated motorized actuators compatible with smart building management systems (BMS)',
      'High wind-load resistance and heavy-duty extruded aluminium alloy construction',
      'Custom blade profiles including aerofoil, rectangular, and parabolic geometries',
      'Durable architectural powder-coated (RAL) or anodized surface finishes'
    ],
    featuresDE: [
      'Dynamischer Sonnenschutz mit Reduzierung des sommerlichen Kühlbedarfs um bis zu 35%',
      'Integrierte Motorantriebe, kompatibel mit modernen Gebäudeleitsystemen (GLT/BMS)',
      'Hohe Windlaststabilität durch stranggepresste Aluminiumlegierungen nach EN AW-6063',
      'Flexible Lamellengeometrien: Tragflächen-, Rechteck- und Parabolprofile',
      'Hochwetterfeste Pulverbeschichtung in allen RAL-Farben oder Eloxalqualität'
    ]
  },
  {
    id: 'architectural-louvers',
    folder: 'Architectural Louver',
    name: 'Architectural Louver Cladding',
    nameDE: 'Architektonische Lamellenfassaden',
    categoryKey: 'custom',
    categoryName: 'Customized Aluminium Solutions',
    categoryNameDE: 'Maßgeschneiderte Sonderlösungen',
    series: 'Fixed Architectural Louvers & Brise-Soleil',
    isCustom: true,
    tagline: 'Fixed-profile architectural louver systems delivering distinct facade texture, rhythmic visual identity, and passive solar protection.',
    taglineDE: 'Feststehende architektonische Lamellensysteme für prägnante Fassadentexturen, visuelle Rhythmen und passiven Sonnenschutz.',
    spec: 'Architectural and decorative louvers are fixed-profile extruded aluminum elements engineered to elevate building facades with rich texture, rhythm, and distinct visual identity. In addition to aesthetic expression, these systems deliver permanent passive solar shading, privacy screening, and mechanical equipment concealment (rooftop plant enclosures, parking garage ventilation screens). Fabricated with concealed fasteners and structural substructures for flawless continuity.',
    specDE: 'Architektonische und dekorative Lamellensysteme sind feststehende stranggepresste Aluminiumelemente, die Gebäudefassaden Tiefe, Rhythmus und eine unverwechselbare architektonische Identität verleihen. Neben der visuellen Gestaltung bieten sie wirksamen passiven Sonnenschutz, Sichtschutz sowie die optische Verkleidung von Technikaufbauten, Parkhäusern und Lüftungszentralen. Die Montage erfolgt über nicht sichtbare Befestigungen auf statisch bemessenen Unterkonstruktionen.',
    depth: null,
    faceWidth: null,
    uValue: null,
    soundReduction: null,
    burglarResistance: null,
    glassThickness: null,
    customSpecNote: 'Continuous or segmented blade configurations with variable pitch angles and spacing tailored to solar orientation and airflow needs.',
    customSpecNoteDE: 'Horizontale oder vertikale Lamellenanordnung mit flexiblen Neigungswinkeln und Lamellenabständen, abgestimmt auf Sonnenstand und Lüftungsanforderungen.',
    schuecoUrlDE: null,
    schuecoUrlEN: null,
    features: [
      'Architectural visual accentuation with crisp shadow lines and linear depth',
      'Passive solar shading reducing solar heat gain coefficients on glazed facades',
      'Effective ventilation screening for technical plant rooms, cooling towers, and carparks',
      'Concealed bracket fixing systems ensuring clean, unobstructed facade appearances',
      'Corrosion-resistant aluminium construction suited for extreme weather and coastal environments'
    ],
    featuresDE: [
      'Prägnanter architektonischer Akzent mit klaren Schattenfugen und Tiefenwirkung',
      'Passiver baulicher Sonnenschutz zur Reduzierung des g-Wertes verglaster Fassaden',
      'Effektiver Wetterschutz und Belüftung für Lüftungszentralen, Rückkühlwerke und Parkdecks',
      'Verdeckte Befestigungssysteme für ein sauberes, schraubenloses Fugenbild',
      'Witterungs- und meerwasserbeständige Legierungen für langlebige Fassadenqualität'
    ]
  }
];

// Initialize images and fallback schuecoUrl on each product
productsCatalog.forEach(p => {
  const imgs = getFolderImages(p.folder);
  // Slide 22: Display finished architectural building image (2/2) first for Architectural Louver Cladding
  if (p.id === 'architectural-louvers' && imgs.length > 1) {
    imgs.sort((a, b) => {
      const aIsFinished = a.includes('architectural_louver_2');
      const bIsFinished = b.includes('architectural_louver_2');
      if (aIsFinished && !bIsFinished) return -1;
      if (!aIsFinished && bIsFinished) return 1;
      return a.localeCompare(b);
    });
  }
  p.images = imgs;
  p.imageUrl = p.images && p.images.length > 0 ? p.images[0] : '';
  p.schuecoUrl = p.schuecoUrlDE || p.schuecoUrlEN;
});
