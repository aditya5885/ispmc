import heroArchImg from '../assets/images/hero-architecture.jpg';
import servicePmImg from '../assets/images/service-pm.jpg';
import serviceFmImg from '../assets/images/service-fm.jpg';
import serviceHvacImg from '../assets/images/service-hvac.jpg';
import serviceKitchenImg from '../assets/images/service-kitchen.jpg';
import serviceRestorationImg from '../assets/images/service-restoration.jpg';
import serviceFacadeImg from '../assets/images/service-facade.jpg';

export type ProjectCategory = 'All' | 'Projects' | 'Facility' | 'Cleaning' | 'Restoration';

export interface ProjectGalleryItem {
  id: string;
  title: string;
  serviceType: string;
  category: Exclude<ProjectCategory, 'All'>;
  scopeSummary: string;
  image: string;
  imageAlt: string;
  isPlaceholder: boolean;
}

export const projectCategories: ProjectCategory[] = [
  'All',
  'Projects',
  'Facility',
  'Cleaning',
  'Restoration',
];

/**
 * Project Gallery Placeholders
 * ------------------------------------------------------------
 * Clearly labelled placeholder entries awaiting verified ISPMC
 * project photography and approved project titles from the client.
 */
export const projectsData: ProjectGalleryItem[] = [
  {
    id: 'proj-1',
    title: 'Commercial Development — Project Oversight [Placeholder]',
    serviceType: 'Project Management Consultancy',
    category: 'Projects',
    scopeSummary:
      'Placeholder entry for verified ISPMC project management photography, scope overview and handover highlights.',
    image: servicePmImg,
    imageAlt: 'Placeholder architectural photograph representing project management consultancy',
    isPlaceholder: true,
  },
  {
    id: 'proj-2',
    title: 'Integrated Building Operations [Placeholder]',
    serviceType: 'Facilities Management',
    category: 'Facility',
    scopeSummary:
      'Placeholder entry for verified ISPMC commercial facilities management and MEP maintenance photography.',
    image: serviceFmImg,
    imageAlt: 'Placeholder architectural photograph representing commercial facilities management',
    isPlaceholder: true,
  },
  {
    id: 'proj-3',
    title: 'Commercial HVAC & Air Quality Servicing [Placeholder]',
    serviceType: 'AC Duct & HVAC Cleaning',
    category: 'Cleaning',
    scopeSummary:
      'Placeholder entry for verified ISPMC HVAC duct inspection and indoor air quality cleaning photography.',
    image: serviceHvacImg,
    imageAlt: 'Placeholder technical photograph representing HVAC ductwork cleaning',
    isPlaceholder: true,
  },
  {
    id: 'proj-4',
    title: 'High-Rise Curtain-Wall Maintenance [Placeholder]',
    serviceType: 'Rope Access & Façade Services',
    category: 'Facility',
    scopeSummary:
      'Placeholder entry for verified ISPMC rope access facade inspection and glazing maintenance photography.',
    image: serviceFacadeImg,
    imageAlt: 'Placeholder architectural photograph representing rope access facade maintenance',
    isPlaceholder: true,
  },
  {
    id: 'proj-5',
    title: 'Hospitality Exhaust & Hygiene Compliance [Placeholder]',
    serviceType: 'Kitchen Exhaust & Grease Trap Cleaning',
    category: 'Cleaning',
    scopeSummary:
      'Placeholder entry for verified ISPMC commercial kitchen exhaust degreasing and grease trap servicing photography.',
    image: serviceKitchenImg,
    imageAlt: 'Placeholder technical photograph representing commercial kitchen exhaust cleaning',
    isPlaceholder: true,
  },
  {
    id: 'proj-6',
    title: 'Commercial Interior Damage Remediation [Placeholder]',
    serviceType: 'Water, Fire & Mould Restoration',
    category: 'Restoration',
    scopeSummary:
      'Placeholder entry for verified ISPMC moisture assessment, drying and interior restoration photography.',
    image: serviceRestorationImg,
    imageAlt: 'Placeholder technical photograph representing commercial building restoration',
    isPlaceholder: true,
  },
  {
    id: 'proj-7',
    title: 'Multi-Disciplinary Turnkey Coordination [Placeholder]',
    serviceType: 'Project Management Consultancy',
    category: 'Projects',
    scopeSummary:
      'Placeholder entry for verified ISPMC architectural exterior and turnkey coordination photography.',
    image: heroArchImg,
    imageAlt: 'Placeholder architectural photograph representing commercial tower project coordination',
    isPlaceholder: true,
  },
];

