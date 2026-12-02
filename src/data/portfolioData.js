import { getFolderImages } from './productsData';
import privatresidenzImg from '../assets/portfolio/privatresidenz.webp';
import santaPonsaImg from '../assets/portfolio/santa_ponsa.webp';
import bismarckhausImg from '../assets/portfolio/bismarckhaus.webp';
import spreeStudiosImg from '../assets/portfolio/spree_studios.webp';
import sectorHospitalityImg from '../assets/client/sector_hospitality.webp';
import acmBuilding3Img from '../assets/Products/Aluminum Composite Panels/acm_building_render_3.webp';

const uniqueImgs = (arr) => Array.from(new Set(arr.filter(Boolean)));

const alsterImgs = uniqueImgs([
  ...getFolderImages('AS PD 75 HI').slice(0, 1),
  ...getFolderImages('ASE80').slice(0, 1),
  ...getFolderImages('AWS 90 SI').slice(0, 1)
]);

const dortmundImgs = uniqueImgs([
  acmBuilding3Img,
  ...getFolderImages('FWS 50.SG').slice(0, 1),
  ...getFolderImages('FWS 50').slice(0, 1)
]);

const alpineImgs = uniqueImgs([
  sectorHospitalityImg,
  ...getFolderImages('AF UDC 80').slice(0, 1),
  ...getFolderImages('ASE 67 PD').slice(0, 1)
]);

// TODO: Update portfolio project list & photos once separate reference list is supplied by client (Slides 25-26)
export const portfolioProjects = [
  {
    id: 'privatresidenz-hamburg',
    title: 'Privatresidenz Hamburg',
    titleDE: 'Privatresidenz Hamburg',
    location: 'Hamburg, Germany',
    locationDE: 'Hamburg, Deutschland',
    sectorId: 'residential',
    sector: 'Residential',
    sectorDE: 'Wohnungsbau',
    isOfficialLampag: true,
    lampagUrl: 'https://lampag.com/privat-residenz/',
    image: privatresidenzImg,
    images: uniqueImgs([
      privatresidenzImg,
      ...getFolderImages('AWS 75 SI').slice(0, 2),
      ...getFolderImages('ASE60').slice(0, 1)
    ]),
    systems: 'Schüco AWS 75 Windows & Schüco ASS 70 Sliding Doors',
    systemsDE: 'Schüco AWS 75 Fenster & Schüco ASS 70 Schiebetüren',
    glass: 'Triple Glazing Ug 0.5',
    glassDE: 'Dreifachverglasung Ug 0,5',
    glassArea: '4,100 sqft (~380 m²)',
    completion: '2018',
    architect: 'Private Architectural Commission',
    architectDE: 'Private Bauherrschaft & Architektur',
    summary: 'High-end private residential estate in Hamburg featuring thermally optimized Schüco AWS 75 window profiles and heavy-duty Schüco ASS 70 sliding doors with 4,100 sqft of triple glazing (Ug 0.5) ensuring maximum energy efficiency and tranquility.',
    summaryDE: 'Exklusive Privatresidenz in Hamburg mit wärmegedämmten Schüco AWS 75 Fenstern, leichtgängigen Schüco ASS 70 Hebeschiebetüren und 4.100 sqft Dreifach-Isolierverglasung (Ug 0,5) für höchste Energieeffizienz und Wohnkomfort.'
  },
  {
    id: 'santa-ponsa-mallorca',
    title: 'Santa Ponsa Luxury Villa',
    titleDE: 'Santa Ponsa Luxusvilla',
    location: 'Santa Ponsa, Mallorca, Spain',
    locationDE: 'Santa Ponsa, Mallorca, Spanien',
    sectorId: 'hospitality',
    sector: 'Hospitality & Luxury Living',
    sectorDE: 'Hotel- & Luxuswohnbau',
    isOfficialLampag: true,
    lampagUrl: 'https://lampag.com/santa-ponsa/',
    image: santaPonsaImg,
    images: uniqueImgs([
      santaPonsaImg,
      ...getFolderImages('AS 75 FD').slice(0, 2),
      ...getFolderImages('AWS 70 HI').slice(0, 1)
    ]),
    systems: 'Schüco AWS 70.HI Windows & Schüco ASS 70.FD Folding Doors',
    systemsDE: 'Schüco AWS 70.HI Fenster & Schüco ASS 70.FD Falttüren',
    glass: 'Double Glazing Ug 1.0 & Warema Solar Blinds',
    glassDE: 'Zweifachglas Ug 1,0 mit integrierten Warema Jalousien',
    completion: '2020',
    architect: 'Mediterranean Architectural Studio',
    architectDE: 'Mediterranes Architekturbüro',
    summary: 'Contemporary Mediterranean luxury villa in Santa Ponsa combining thermal Schüco AWS 70.HI profiles with expansive Schüco ASS 70.FD folding sliding doors and integrated Warema solar louvers for seamless open-air coastal living.',
    summaryDE: 'Zeitgenössische Luxusvilla in Santa Ponsa, Mallorca, mit Schüco AWS 70.HI Fenstern, raumhohen Schüco ASS 70.FD Falttüren und automatisierten Warema Raffstore-Jalousien für nahtloses Innen-Außen-Wohnen am Mittelmeer.'
  },
  {
    id: 'bismarckhaus-stuttgart',
    title: 'Bismarckhaus Commercial Complex',
    titleDE: 'Bismarckhaus Geschäftshaus',
    location: 'Stuttgart, Germany',
    locationDE: 'Stuttgart, Deutschland',
    sectorId: 'commercial',
    sector: 'Commercial & Office',
    sectorDE: 'Gewerbe & Bürogebäude',
    isOfficialLampag: true,
    lampagUrl: 'https://lampag.com/bismarckhaus/',
    image: bismarckhausImg,
    images: uniqueImgs([
      bismarckhausImg,
      ...getFolderImages('AWS 75 SI').slice(0, 1),
      ...getFolderImages('ASE80').slice(0, 1)
    ]),
    systems: 'Schüco AWS 75.SI Windows & Schüco ASS 70.HI Sliding Systems',
    systemsDE: 'Schüco AWS 75.SI Fenster & Schüco ASS 70.HI Schiebetüren',
    glass: 'Triple Glazing Ug 0.5 (Solar Control)',
    glassDE: 'Dreifachverglasung Ug 0,5 (Sonnenschutz)',
    completion: '2015',
    architect: 'SHARC Architects Stuttgart',
    architectDE: 'SHARC Architekten Stuttgart',
    summary: 'Prestigious commercial and urban architectural development in Stuttgart engineered with super-insulated Schüco AWS 75.SI window elements and Schüco ASS 70.HI sliding portals with triple glazing (Ug 0.5).',
    summaryDE: 'Repräsentatives Geschäfts- und Bürogebäude in Stuttgart (Architekturbüro SHARC) mit Schüco AWS 75.SI Fensterelementen, Schüco ASS 70.HI Schiebetüren und hocheffizienter Dreifachverglasung (Ug 0,5).'
  },
  {
    id: 'spree-studios-berlin',
    title: 'Spree Studios Creative Campus',
    titleDE: 'Spree Studios Kreativcampus',
    location: 'Berlin, Germany',
    locationDE: 'Berlin, Deutschland',
    sectorId: 'commercial',
    sector: 'Commercial & Studios',
    sectorDE: 'Gewerbe & Kreativstudios',
    isOfficialLampag: true,
    lampagUrl: 'https://lampag.com/spree-studios/',
    image: spreeStudiosImg,
    images: uniqueImgs([
      spreeStudiosImg,
      ...getFolderImages('AWS 60 CV').slice(0, 1),
      ...getFolderImages('FWS 50').slice(0, 1)
    ]),
    systems: 'Schüco AWS 57.RO Motorized Roof Windows & Schüco AWS 75 Façades',
    systemsDE: 'Schüco AWS 57.RO Motorisierte Dachfenster & Schüco AWS 75 Fensterfassaden',
    glass: 'High-Performance Solar Control Glazing',
    glassDE: 'Hochleistungs-Sonnenschutzverglasung',
    completion: '2018',
    architect: 'Berlin Architectural Office',
    architectDE: 'Berliner Architekturbüro',
    summary: 'Innovative waterfront creative studio campus on the river Spree in Berlin, engineered with automated motorized Schüco AWS 57.RO skylight vents and expansive Schüco AWS 75 window façade elements.',
    summaryDE: 'Innovativer Kreativ- und Studiokomplex an der Spree in Berlin mit automatisierten, motorisierten Schüco AWS 57.RO Dachfenstern und großflächigen Schüco AWS 75 Fensterfassaden.'
  },
  {
    id: 'alster-penthouse-hamburg',
    title: 'Alster View Waterfront Penthouse',
    titleDE: 'Alster View Penthouse-Residenz',
    location: 'Hamburg, Germany',
    locationDE: 'Hamburg, Deutschland',
    sectorId: 'residential',
    sector: 'Residential',
    sectorDE: 'Wohnungsbau',
    isOfficialLampag: false,
    image: alsterImgs[0],
    images: alsterImgs,
    systems: 'Schüco ASE 80.HI Panoramic Sliding Doors & AWS 90.SI+ Windows',
    systemsDE: 'Schüco ASE 80.HI Panorama-Schiebetüren & AWS 90.SI+ Fenster',
    glass: 'Acoustic Triple Glazing Ug 0.5',
    glassDE: 'Schallschutz-Dreifachverglasung Ug 0,5',
    completion: '2022',
    architect: 'Hanseatic Architecture Studio',
    architectDE: 'Hanseatisches Architekturstudio',
    summary: 'Exclusive luxury penthouse on Lake Alster featuring floor-to-ceiling panoramic sliding doors with flush zero-threshold tracks and automated drives.',
    summaryDE: 'Exklusive Penthouse-Residenz an der Alster mit raumhohen Panorama-Schiebetüren, barrierefreien Nullschwellen und verdeckten elektrischen Antrieben.'
  },
  {
    id: 'dortmund-tech-hub',
    title: 'Dortmund Innovation & Technology Hub',
    titleDE: 'Dortmund Technologie & Innovationszentrum',
    location: 'Dortmund, Germany',
    locationDE: 'Dortmund, Deutschland',
    sectorId: 'commercial',
    sector: 'Commercial & Office',
    sectorDE: 'Gewerbe & Bürogebäude',
    isOfficialLampag: false,
    image: dortmundImgs[0],
    images: dortmundImgs,
    systems: 'Schüco FWS 50.SG Structural Glazing Façade & ADS 75 Doors',
    systemsDE: 'Schüco FWS 50.SG Structural-Glazing-Fassade & ADS 75 Türen',
    glass: 'Solar Reflective Neutral Glazing',
    glassDE: 'Sonnenschutz-Isolierglas Neutral',
    completion: '2023',
    architect: 'Ruhr District Planungsgesellschaft',
    architectDE: 'Ruhrgebiet Planungsgesellschaft',
    summary: 'Corporate innovation headquarters featuring an all-glass structural silicone glazed curtain wall with integrated heavy-traffic entrance automation.',
    summaryDE: 'Unternehmenszentrale mit vollintegrierter Structural-Glazing-Glasfassade, rahmenloser Außensilhouette und automatisierten Objekttürsystemen.'
  },
  {
    id: 'bavarian-alpine-resort',
    title: 'Bavarian Alpine Boutique Resort',
    titleDE: 'Bayerisches Alpen Boutique-Resort',
    location: 'Garmisch-Partenkirchen, Germany',
    locationDE: 'Garmisch-Partenkirchen, Deutschland',
    sectorId: 'hospitality',
    sector: 'Hospitality & Leisure',
    sectorDE: 'Hotel- & Ferienresort',
    isOfficialLampag: false,
    image: alpineImgs[0],
    images: alpineImgs,
    systems: 'Schüco AF UDC 80 Unitized Façade & AD UP 75 Doors',
    systemsDE: 'Schüco AF UDC 80 Elementfassade & AD UP 75 Türen',
    glass: 'Triple Low-E Alpine Climate Glazing',
    glassDE: 'Alpin-Dreifach-Wärmeschutzglas',
    completion: '2023',
    architect: 'Alpine Studio Architecture',
    architectDE: 'Alpines Architekturstudio',
    summary: 'Pre-assembled unitized curtain wall elements designed for extreme weather loads, offering panoramic mountain views and Passive House energy ratings.',
    summaryDE: 'Vorgefertigte Elementfassadenkonstruktion für extreme alpine Wind- und Schneelasten mit ununterbrochenem Panoramablick auf die Bergwelt.'
  }
];
