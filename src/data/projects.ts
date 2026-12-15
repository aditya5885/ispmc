import project1Img from '../assets/images/project-1.jpg';
import project2Img from '../assets/images/project-2.jpg';
import project3Img from '../assets/images/project-3.jpg';
import project4Img from '../assets/images/project-4.jpg';
import project5Img from '../assets/images/project-5.jpg';
import project6Img from '../assets/images/project-6.jpg';
import project7Img from '../assets/images/project-7.jpg';

export type ProjectCategory = 'All' | 'Projects' | 'Facility' | 'Cleaning' | 'Restoration';

export interface ProjectGalleryItem {
  id: string;
  title: string;
  serviceType: string;
  category: Exclude<ProjectCategory, 'All'>;
  scopeSummary: string;
  image: string;
  imageAlt: string;
}

export const projectCategories: ProjectCategory[] = [
  'All',
  'Projects',
  'Facility',
  'Cleaning',
  'Restoration',
];

export const projectsData: ProjectGalleryItem[] = [
  {
    id: 'proj-1',
    title: 'Commercial Fit-Out & MEP Supervision',
    serviceType: 'Project Management Consultancy',
    category: 'Projects',
    scopeSummary:
      'End-to-end commercial fit-out supervision, MEP contractor coordination, schedule control and formal handover.',
    image: project1Img,
    imageAlt:
      'Project engineers in safety helmets inspecting overhead MEP ductwork and cable trays inside a commercial office fit-out',
  },
  {
    id: 'proj-2',
    title: 'Chiller Plant & Integrated MEP Operations',
    serviceType: 'Facilities Management',
    category: 'Facility',
    scopeSummary:
      'Preventive maintenance, chilled-water system monitoring and mechanical plant room operations for a commercial tower.',
    image: project2Img,
    imageAlt:
      'Facility technician inspecting chilled-water piping and valves inside a commercial building mechanical plant room',
  },
  {
    id: 'proj-3',
    title: 'Commercial HVAC & Negative-Air Duct Cleaning',
    serviceType: 'AC Duct & HVAC Cleaning',
    category: 'Cleaning',
    scopeSummary:
      'Full-floor rotary duct brushing, HEPA negative-air extraction and air quality sanitization with minimal occupant disruption.',
    image: project3Img,
    imageAlt:
      'Commercial galvanized HVAC duct opened in a ceiling void with negative-air extraction hose and rotary brush assembly',
  },
  {
    id: 'proj-4',
    title: 'High-Rise Rope Access & Façade Maintenance',
    serviceType: 'Rope Access & Façade Services',
    category: 'Facility',
    scopeSummary:
      'High-level curtain-wall glazing cleaning, silicone joint inspection and exterior maintenance via certified rope access.',
    image: project4Img,
    imageAlt:
      'Two rope access technicians in industrial harnesses and helmets abseiling down a modern glass commercial tower facade',
  },
  {
    id: 'proj-5',
    title: 'Hospitality Exhaust & Grease-Trap Hygiene',
    serviceType: 'Kitchen Exhaust & Grease Trap Cleaning',
    category: 'Cleaning',
    scopeSummary:
      'After-hours commercial hotel kitchen canopy degreasing, baffle filter deep cleaning and exhaust ductwork servicing.',
    image: project5Img,
    imageAlt:
      'Technician in dark coveralls cleaning inside a stainless steel hotel kitchen extraction hood with removed baffle filters nearby',
  },
  {
    id: 'proj-6',
    title: 'Commercial Water-Damage Drying & Remediation',
    serviceType: 'Water, Fire & Mould Restoration',
    category: 'Restoration',
    scopeSummary:
      'Rapid structural moisture mapping, high-velocity air-mover drying and commercial interior remediation.',
    image: project6Img,
    imageAlt:
      'Commercial office water-damage restoration using industrial air-mover blowers and dehumidifier along a damp drywall partition',
  },
  {
    id: 'proj-7',
    title: 'Commercial Business Tower Handover',
    serviceType: 'Project Management Consultancy',
    category: 'Projects',
    scopeSummary:
      'Multi-disciplinary turnkey coordination, snagging, commissioning and final handover for a flagship commercial development.',
    image: project7Img,
    imageAlt:
      'Newly completed modern glass-and-limestone commercial business tower and landscaped podium plaza in bright morning sunlight',
  },
];
