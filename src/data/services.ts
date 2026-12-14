import servicePmImg from '../assets/images/service-pm.jpg';
import serviceFmImg from '../assets/images/service-fm.jpg';
import serviceHvacImg from '../assets/images/service-hvac.jpg';
import serviceKitchenImg from '../assets/images/service-kitchen.jpg';
import serviceWaterImg from '../assets/images/service-water.jpg';
import serviceRestorationImg from '../assets/images/service-restoration.jpg';
import serviceAsbestosImg from '../assets/images/service-asbestos.jpg';
import serviceFacadeImg from '../assets/images/service-facade.jpg';

export type ServiceIconName =
  | 'clipboard-list'
  | 'building'
  | 'wind'
  | 'flame'
  | 'droplets'
  | 'shield-alert'
  | 'hard-hat'
  | 'arrow-up-right';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  overview: string;
  whatsIncluded: string[];
  whereWeWork: string[];
  icon: ServiceIconName;
  image: string;
  imageAlt: string;
  featured?: boolean;
  draftConfirmationNote?: string;
}

/**
 * Draft Service Catalogue (per ISPMC UX Design & Content Document v1.0)
 * All 8 entries are editable and marked for client confirmation prior to launch.
 */
export const servicesData: ServiceItem[] = [
  {
    id: 'project-management-consultancy',
    index: '01',
    title: 'Project Management Consultancy',
    shortDescription:
      'End-to-end planning, scheduling, cost control, contractor coordination and reporting for your project.',
    overview:
      'ISPMC provides structured project leadership from initial feasibility and scope definition through procurement, site supervision and final handover. Acting as your single point of accountability, we align contractors, consultants and budgets so complex builds stay on track.',
    whatsIncluded: [
      'Project scope definition, master scheduling and milestone tracking',
      'Cost control, tender evaluation and contractor coordination',
      'Site supervision, quality assurance and HSE oversight',
      'Transparent executive progress reporting and risk management',
      'Commissioning, snagging and formal project handover documentation',
    ],
    whereWeWork: ['Commercial Towers', 'Industrial Sites', 'Residential Developments', 'Hospitals', 'Hotels'],
    icon: 'clipboard-list',
    image: servicePmImg,
    imageAlt: 'Project manager in hard hat and hi-vis vest reviewing drawings on a tablet with a site engineer',
    featured: true,
  },
  {
    id: 'facilities-management',
    index: '02',
    title: 'Facilities Management',
    shortDescription:
      'Planned and reactive maintenance of buildings and MEP systems to keep operations running smoothly.',
    overview:
      'We deliver integrated hard and soft facilities management programmes designed to protect asset longevity, minimise downtime and maintain safe, welcoming environments across commercial, residential and institutional portfolios.',
    whatsIncluded: [
      'Planned preventive maintenance (PPM) schedules for MEP assets',
      'Reactive maintenance and rapid fault resolution',
      'HVAC, electrical, plumbing and civil upkeep coordination',
      'Asset lifecycle tracking and compliance inspections',
      'Single-contract vendor oversight and performance reporting',
    ],
    whereWeWork: ['Offices', 'Villas & Compounds', 'Hospitals', 'Hotels', 'Educational Campuses'],
    icon: 'building',
    image: serviceFmImg,
    imageAlt: 'Facilities technician testing an electrical distribution panel in a commercial plant room',
    featured: true,
  },
  {
    id: 'ac-duct-hvac-cleaning',
    index: '03',
    title: 'AC Duct & HVAC Cleaning',
    shortDescription:
      'Inspection, cleaning and disinfection of air systems for healthier indoor air and better efficiency.',
    overview:
      'Accumulated dust, debris and microbial growth inside ductwork reduce airflow efficiency and degrade indoor air quality. Our specialist teams inspect, mechanically clean and sanitise HVAC networks with minimal disruption to building occupants.',
    whatsIncluded: [
      'Pre-clean visual and technical duct system inspection',
      'Mechanical agitation and HEPA-filtered vacuum extraction',
      'Air handling unit (AHU), coil and diffuser cleaning',
      'Safe system disinfection and odour neutralisation',
      'Before-and-after photographic inspection report',
    ],
    whereWeWork: ['Offices', 'Hospitals', 'Hotels', 'Villas', 'Industrial Sites'],
    icon: 'wind',
    image: serviceHvacImg,
    imageAlt: 'Technician cleaning the inside of an AC duct with a rotary brush through an open office ceiling',
  },
  {
    id: 'kitchen-exhaust-grease-trap-cleaning',
    index: '04',
    title: 'Kitchen Exhaust & Grease Trap Cleaning',
    shortDescription:
      'Grease removal and drain line cleaning that reduce fire risk and prevent blockages and odours.',
    overview:
      'Commercial kitchens accumulate flammable grease deposits across canopies, ducts and extractor fans. ISPMC provides thorough kitchen exhaust degreasing and grease trap servicing to support fire safety, hygiene compliance and uninterrupted kitchen operations.',
    whatsIncluded: [
      'Canopy hood, baffle filter and plenum deep degreasing',
      'Vertical and horizontal exhaust ductwork cleaning',
      'Extractor fan inspection and blade degreasing',
      'Grease trap pumping, cleaning and drain line clearance',
      'Post-service cleanliness documentation and maintenance schedule',
    ],
    whereWeWork: ['Hotels', 'Restaurants & Catering', 'Hospitals', 'Institutional Kitchens', 'Commercial Food Courts'],
    icon: 'flame',
    image: serviceKitchenImg,
    imageAlt: 'Technician degreasing a stainless steel commercial kitchen exhaust hood',
  },
  {
    id: 'water-tank-cleaning-disinfection',
    index: '05',
    title: 'Water Tank Cleaning & Disinfection',
    shortDescription:
      'Safe, hygienic cleaning and disinfection of storage tanks and pipelines.',
    overview:
      'Regular cleaning and disinfection of potable and domestic water storage systems is essential to prevent sediment build-up, biofilm and waterborne contamination. We follow controlled draining, scrubbing and sanitisation protocols.',
    whatsIncluded: [
      'Controlled tank draining and sediment/sludge removal',
      'High-pressure internal surface washing and mechanical scrubbing',
      'Approved disinfection of storage tanks and connected pipelines',
      'Visual structural inspection of linings, valves and covers',
      'Flushing, refilling and completion report handover',
    ],
    whereWeWork: ['Residential Towers', 'Villas', 'Hospitals', 'Hotels', 'Industrial Facilities'],
    icon: 'droplets',
    image: serviceWaterImg,
    imageAlt: 'Technician in navy uniform pressure-washing the inside of an open rooftop water storage tank',
  },
  {
    id: 'water-fire-mould-restoration',
    index: '06',
    title: 'Water, Fire & Mould Restoration',
    shortDescription:
      'Rapid response to damage, including drying, cleaning, remediation and restoration of affected areas.',
    overview:
      'Unexpected water ingress, fire damage or mould outbreaks require swift, methodical intervention to prevent structural deterioration and secondary health hazards. Our restoration specialists stabilise, remediate and return affected spaces to safe operational condition.',
    whatsIncluded: [
      'Rapid site assessment and moisture/damage mapping',
      'Water extraction, structural drying and dehumidification',
      'Soot, smoke residue removal and odour remediation',
      'Safe containment and mould remediation procedures',
      'Surface restoration and post-remediation verification',
    ],
    whereWeWork: ['Offices', 'Villas', 'Hotels', 'Hospitals', 'Industrial Sites'],
    icon: 'shield-alert',
    image: serviceRestorationImg,
    imageAlt: 'Restoration technician measuring wall moisture beside air movers and a dehumidifier',
  },
  {
    id: 'asbestos-survey-removal',
    index: '07',
    title: 'Asbestos Survey & Removal',
    shortDescription:
      'Thorough inspection, controlled removal and compliant disposal of hazardous materials.',
    overview:
      'Managing asbestos-containing materials demands disciplined containment, regulatory adherence and documented disposal. We coordinate surveys, risk assessments and safe abatement workflows to protect building occupants and contractors.',
    whatsIncluded: [
      'Site survey, material identification and risk assessment',
      'Controlled containment setup and negative-pressure protocols',
      'Safe removal by trained hazardous-material personnel',
      'Compliant packaging, transport and authorised disposal coordination',
      'Clearance verification and formal compliance documentation',
    ],
    whereWeWork: ['Industrial Sites', 'Legacy Commercial Buildings', 'Institutional Facilities', 'Refurbishment Projects'],
    icon: 'hard-hat',
    image: serviceAsbestosImg,
    imageAlt: 'Asbestos removal worker in coveralls and respirator removing ceiling boards inside a sealed containment',
    draftConfirmationNote:
      'Client to confirm applicable hazardous-material licences and local authority certifications prior to launch.',
  },
  {
    id: 'rope-access-facade-services',
    index: '08',
    title: 'Rope Access & Façade Services',
    shortDescription:
      'Safe high-rise cleaning, inspection and maintenance without heavy scaffolding.',
    overview:
      'High-rise glazing, cladding and architectural facades require specialist access solutions that minimise ground disruption and cost. Our rope access teams execute cleaning, sealing and facade inspections with strict fall-protection protocols.',
    whatsIncluded: [
      'High-rise curtain-wall glass and cladding cleaning',
      'Visual facade condition surveys and leak investigation',
      'Silicone joint resealing and minor exterior maintenance',
      'Signage, lighting and architectural fixture access support',
      'Full rigging risk assessments and safety method statements',
    ],
    whereWeWork: ['High-Rise Offices', 'Hotels', 'Residential Towers', 'Hospitals', 'Commercial Landmarks'],
    icon: 'arrow-up-right',
    image: serviceFacadeImg,
    imageAlt: 'Rope access technician cleaning the glass curtain wall of a high-rise building',
    draftConfirmationNote:
      'Client to confirm rope access technician certifications (e.g., IRATA) before publishing specific accreditations.',
  },
];

