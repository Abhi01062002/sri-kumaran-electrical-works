export const COMPANY_INFO = {
  name: 'Sri Kumaran Electrical Works',
  shortName: 'SKE',
  tagline: "TNEB Government Approved 'A' Grade Contractors",
  heroHeading: 'Powering Industries with Reliable Electrical Engineering',
  heroDescription:
    'Professional electrical design, installation, commissioning and engineering solutions delivered with quality, reliability and technical expertise.',
  phones: [
    {
      display: '95979 48681',
      raw: '+919597948681',
      whatsapp: '919597948681',
      label: 'Primary Contact',
    },
    {
      display: '86673 91810',
      raw: '+918667391810',
      whatsapp: '918667391810',
      label: 'Alternate Contact',
    },
  ],
  email: 'poigaibalu@yahoo.com',
  addressLines: [
    'Mela Eruthigoundanpatty, Poigaipatty (PO),',
    'Manapparai TK, Trichy DT – 621306,',
    'Tamil Nadu, India.',
  ],
  fullAddress:
    'Mela Eruthigoundanpatty, Poigaipatty (PO), Manapparai TK, Trichy DT – 621306, Tamil Nadu, India.',
  gstin: '33AQDPB6279M3ZI',
  plusCode: 'HCG3+7M, Poigaipatti, Tamil Nadu 621306',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=HCG3%2B7M%2C+Poigaipatti%2C+Tamil+Nadu+621306',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=HCG3%2B7M,%20Poigaipatti,%20Tamil%20Nadu%20621306&t=&z=15&ie=UTF8&iwloc=&output=embed',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact Us', href: '#contact' },
];

export const SERVICES_LIST = [
  {
    id: 'electrical-design',
    title: 'Electrical Design',
    shortDesc:
      'Structured electrical system layouts, load planning, single-line diagrams, and distribution schematics tailored for safe industrial and commercial operations.',
    icon: 'Compass',
    imageKey: 'electricalDesign',
    highlights: ['Single-Line Diagrams', 'Load & Distribution Planning', 'Code-Compliant Layouts'],
    deliverables: [
      'Connected load scheduling & feeder sizing planning',
      'Single-Line Diagrams (SLD) & distribution architecture',
      'Switchgear, earthing & cable routing layouts',
      'Panel GA (General Arrangement) & wiring schematics',
    ],
    checkpoints: ['Load Assessment', 'SLD Drafting', 'Protection Coordination', 'Layout Sign-Off'],
  },
  {
    id: 'electrical-installation',
    title: 'Electrical Installation',
    shortDesc:
      'End-to-end execution of industrial and commercial electrical installations with disciplined cabling, earthing, switchgear mounting, and site safety practices.',
    icon: 'Wrench',
    imageKey: 'industrialSwitchgear',
    highlights: ['Switchgear & Cabling', 'Structured Termination', 'Site Safety Discipline'],
    deliverables: [
      'Industrial & commercial power distribution cabling',
      'Switchgear, distribution board & panel erection',
      'Structured cable tray routing, glanding & termination',
      'Dedicated earthing network & safety execution',
    ],
    checkpoints: ['Site Readiness', 'Tray & Cable Laying', 'Panel Erection', 'Earthing & Termination'],
  },
  {
    id: 'electrical-commissioning',
    title: 'Electrical Commissioning',
    shortDesc:
      'Systematic inspection, testing, protection verification, and energized commissioning to ensure electrical systems operate reliably before handover.',
    icon: 'Activity',
    imageKey: 'installationCommissioning',
    highlights: ['Pre-Energization Checks', 'Protection Verification', 'Reliable Handover'],
    deliverables: [
      'Pre-energization physical & mechanical clearance checks',
      'Insulation resistance & continuity verification',
      'Control interlock, relay & breaker trip testing',
      'Phasing checks & controlled load energization',
    ],
    checkpoints: ['Visual & Torque Check', 'IR & Continuity Test', 'Interlock & Trip Test', 'Controlled Handover'],
  },
  {
    id: 'electrical-consultation',
    title: 'Electrical Consultation',
    shortDesc:
      'Practical technical advisory for new facilities, capacity upgrades, utility coordination, and electrical infrastructure planning across Tamil Nadu.',
    icon: 'ClipboardCheck',
    imageKey: 'aboutEngineering',
    highlights: ['Technical Feasibility', 'Infrastructure Planning', 'TNEB Coordination Support'],
    deliverables: [
      'New facility electrical requirement assessment',
      'Power capacity & distribution expansion guidance',
      'Technical documentation & TNEB regulatory alignment',
      'On-site inspection & corrective engineering recommendations',
    ],
    checkpoints: ['Site Study', 'Requirement Review', 'TNEB Alignment', 'Advisory Report'],
  },
  {
    id: 'electrical-engineering',
    title: 'Electrical Engineering',
    shortDesc:
      'Comprehensive electrical engineering services covering power distribution architecture, equipment selection, and dependable system integration.',
    icon: 'Cpu',
    imageKey: 'heroSubstation',
    highlights: ['Power Distribution', 'System Integration', 'Engineering Precision'],
    deliverables: [
      'End-to-end industrial power system engineering',
      'Switchgear & distribution equipment specification',
      'Fault protection & earthing system integration',
      'Single-source technical supervision across execution',
    ],
    checkpoints: ['System Architecture', 'Equipment Selection', 'Execution Oversight', 'Performance Check'],
  },
  {
    id: 'panel-board-fabrication',
    title: 'Panel Board Fabrication',
    shortDesc:
      'Custom-engineered fabrication of electrical panel boards built with clean busbar routing, organized control wiring, and durable industrial enclosures.',
    icon: 'Server',
    imageKey: 'panelFabrication',
    highlights: ['Custom Enclosures', 'Precision Busbar Work', 'Clean Control Wiring'],
    deliverables: [
      'Custom-built industrial & commercial electrical panel boards',
      'Precision busbar sizing, bending & phase identification',
      'Neat DIN-rail mounting, ferruled control wiring & metering',
      'Pre-dispatch visual, wiring & insulation inspection',
    ],
    checkpoints: ['Enclosure & GA', 'Busbar & Switchgear', 'Control Wiring & Ferruling', 'Pre-Dispatch Testing'],
  },
];

export const EXPERTISE_PILLARS = [
  {
    code: '01',
    title: 'Electrical Design and Planning',
    description:
      'Methodical electrical layouts, circuit planning, and distribution schematics designed for operational safety, maintainability, and long-term reliability.',
    icon: 'DraftingCompass',
  },
  {
    code: '02',
    title: 'Electrical Installation',
    description:
      'Disciplined field execution by qualified teams following TNEB standards for industrial plants, commercial complexes, and utility infrastructure.',
    icon: 'HardHat',
  },
  {
    code: '03',
    title: 'Electrical System Commissioning',
    description:
      'Thorough verification, insulation and continuity testing, and controlled energization to validate every circuit and panel before operation.',
    icon: 'Gauge',
  },
  {
    code: '04',
    title: 'Engineering Consultation',
    description:
      'Clear, practical engineering guidance from early project planning through execution, helping clients make sound technical decisions.',
    icon: 'Lightbulb',
  },
  {
    code: '05',
    title: 'Electrical Panel Board Fabrication',
    description:
      'In-house panel board fabrication focused on neat internal wiring, proper clearances, reliable switchgear assembly, and clean labelling.',
    icon: 'Boxes',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "TNEB Government Approved 'A' Grade Contractors",
    description:
      'Authorized contracting standing for executing electrical works in compliance with Tamil Nadu Electricity Board regulatory and safety requirements.',
    icon: 'ShieldCheck',
    featured: true,
  },
  {
    title: 'Electrical Engineering Services',
    description:
      'Unified engineering capability spanning technical design, load planning, and complete power distribution execution.',
    icon: 'Zap',
  },
  {
    title: 'Installation & Commissioning Capabilities',
    description:
      'Coordinated site installation and systematic commissioning under single-point technical accountability.',
    icon: 'CheckCircle2',
  },
  {
    title: 'Panel Board Fabrication',
    description:
      'Custom electrical panel boards fabricated with attention to busbar quality, component layout, and neat wiring.',
    icon: 'Layers',
  },
  {
    title: 'Consultation Services',
    description:
      'Dependable engineering consultation supporting industrial, commercial, and institutional power infrastructure projects.',
    icon: 'FileCheck2',
  },
];
