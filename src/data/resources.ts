export interface ResourceArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    id: 'understanding-bitumen',
    category: 'Bitumen Fundamentals',
    readTime: '4 min read',
    title: 'Understanding Bitumen and Its Applications in Infrastructure',
    summary:
      'An overview of how bituminous binders hold mineral aggregates together to form durable road pavements and waterproofing systems across Ghana.',
    sections: [
      {
        heading: 'Role as a Structural Binder',
        body: 'Bitumen is a viscous petroleum-derived binder engineered to coat and bind mineral aggregates into cohesive asphalt mixtures. In road construction, its primary role is to distribute traffic loads across pavement layers while resisting water ingress into the underlying road base.',
      },
      {
        heading: 'Selecting the Right Binder for Site Conditions',
        body: 'Project engineers evaluate traffic intensity, ambient temperatures, and pavement layer thickness before specifying a bitumen grade. Matching the binder grade to local climatic and structural requirements helps preserve surface integrity over the service life of the road.',
      },
      {
        heading: 'Coordinating Supply with Paving Windows',
        body: 'Because asphalt plants and paving crews operate within tight thermal and weather windows, reliable scheduling and clear communication between procurement teams and haulage coordinators are essential to uninterrupted site progress.',
      },
    ],
  },
  {
    id: 'common-types-of-bitumen',
    category: 'Product Guidance',
    readTime: '4 min read',
    title: 'Common Types of Bitumen Used in Road Projects',
    summary:
      'A practical distinction between viscosity-graded asphalt cements such as AC 20 and AC 10 and emulsified binders used in surface treatments.',
    sections: [
      {
        heading: 'Viscosity-Graded Asphalt Cements (AC Grades)',
        body: 'Viscosity-graded binders such as Bitumen AC 20 and Bitumen AC 10 are classified according to their flow characteristics under standardized test conditions. Higher viscosity grades are generally selected where firmer binder behaviour is specified, while lower viscosity grades are considered where project designs call for softer binder characteristics.',
      },
      {
        heading: 'Bitumen Emulsions',
        body: 'Bitumen emulsions suspend fine droplets of bitumen in water using specialized emulsifying agents. Because they remain fluid at lower temperatures than straight asphalt cement, they are widely utilized for tack coats, prime coats, and selected maintenance operations.',
      },
      {
        heading: 'Confirming Project Specifications',
        body: 'Every road contract references specific material schedules set by the supervising consultant or road authority. Suppliers and contractors verify the required grade, packaging format, and documentation before finalizing supply orders.',
      },
    ],
  },
  {
    id: 'role-of-asphalt-in-roads',
    category: 'Civil Engineering',
    readTime: '5 min read',
    title: 'The Role of Asphalt in Modern Road Construction',
    summary:
      'How hot-mix asphalt wearing and binder courses protect road foundations and support commercial transport corridors.',
    sections: [
      {
        heading: 'Multi-Layer Pavement Design',
        body: 'An asphalt road is a multi-layered engineering structure. Beneath the visible black wearing course sit binder layers, crushed-stone road bases, and prepared sub-base earthworks. Each layer works together to transfer heavy axle loads safely to the natural subgrade.',
      },
      {
        heading: 'Compaction and Surface Smoothness',
        body: 'Proper temperature control during laying and disciplined steel-drum and pneumatic compaction eliminate excess air voids, improving resistance to rutting and moisture penetration during Ghana’s rainy seasons.',
      },
      {
        heading: 'Routine Maintenance Matters',
        body: 'Timely sealing of surface cracks and edge repairs keeps water out of the road base, significantly extending the interval before major rehabilitation becomes necessary.',
      },
    ],
  },
  {
    id: 'understanding-bitumen-emulsion',
    category: 'Product Guidance',
    readTime: '3 min read',
    title: 'Understanding Bitumen Emulsion in Surface Treatments',
    summary:
      'Why emulsified bitumen plays a critical role in bonding pavement layers and supporting localized road maintenance.',
    sections: [
      {
        heading: 'Interlayer Bonding (Tack and Prime Coats)',
        body: 'When new asphalt is laid over an existing pavement or compacted granular base, a thin application of bitumen emulsion helps bond the layers into a single structural system, preventing slippage under braking and turning traffic.',
      },
      {
        heading: 'Breaking and Curing Behaviour',
        body: 'Once applied, the water phase separates and evaporates, leaving a continuous film of bitumen gripping the aggregate or pavement surface. Site crews plan application rates around weather conditions and surface cleanliness.',
      },
    ],
  },
  {
    id: 'planning-industrial-supply',
    category: 'Procurement',
    readTime: '4 min read',
    title: 'Planning Industrial Supply Requests Effectively',
    summary:
      'Key details procurement teams should prepare before requesting a bitumen, oil, or construction material quotation.',
    sections: [
      {
        heading: 'Define Quantities and Packaging Early',
        body: 'Specifying whether materials are needed in bulk tanker deliveries or drummed units, along with estimated tonnage or litre volumes, enables suppliers to plan logistics and confirm availability windows accurately.',
      },
      {
        heading: 'Share Precise Delivery Coordinates and Access Notes',
        body: 'Site access conditions — including road width, bridge weight limits, offloading equipment on site, and receiving hours — directly shape vehicle selection and scheduling.',
      },
      {
        heading: 'Align Lead Times with Project Milestones',
        body: 'Submitting supply enquiries ahead of critical paving or construction phases reduces waiting time for site crews and machinery.',
      },
    ],
  },
  {
    id: 'construction-logistics-considerations',
    category: 'Haulage & Logistics',
    readTime: '4 min read',
    title: 'Important Considerations in Construction Logistics and Haulage',
    summary:
      'Coordinating heavy haulage, route planning, and safe offloading for large-scale infrastructure and industrial operations.',
    sections: [
      {
        heading: 'Route Assessment and Corridor Timing',
        body: 'Heavy haulage along urban and inter-city Ghanaian corridors benefits from realistic transit buffers, awareness of peak urban congestion around Accra, and verified offloading readiness at destination yards.',
      },
      {
        heading: 'Safety and Load Integrity',
        body: 'Structured dispatch procedures, clear driver-to-site communication, and strict adherence to load-securing and site PPE rules protect personnel, equipment, and cargo throughout transit.',
      },
    ],
  },
];

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-quote-process',
    category: 'Supply Quotations',
    question: 'How do I request a supply or construction quotation from Agerop Ghana Limited?',
    answer:
      'Use our interactive Request a Quotation page to select your service category (Bitumen Supply, Oil Supply, Haulage, Construction, General Supplies, or Other Enquiries), enter your delivery location and timeline, and review a formatted enquiry summary. You can copy the summary or reach our office directly by telephone on +233 24 564 8598 or +233 27 930 7750.',
  },
  {
    id: 'faq-bitumen-products',
    category: 'Product Enquiries',
    question: 'Which bitumen grades are listed in the AGEROP product catalogue?',
    answer:
      'Agerop Ghana Limited’s publicly listed bitumen products include Bitumen AC 20, Bitumen AC 10, and Bitumen Emulsion. Specific project grade requirements, packaging options, and technical documentation are confirmed directly during quotation discussions.',
  },
  {
    id: 'faq-tds-sds',
    category: 'Product Enquiries',
    question: 'Are Technical Data Sheets (TDS) and Safety Data Sheets (SDS) available?',
    answer:
      'Our Bitumen Supply page includes a dedicated documentation section prepared for genuine company-supplied Technical Data Sheets and Safety Data Sheets. During this demonstration, placeholder specifications are intentionally omitted until official documents are provided by management.',
  },
  {
    id: 'faq-delivery',
    category: 'Delivery Requirements',
    question: 'What delivery information should we include for bitumen or oil haulage enquiries?',
    answer:
      'Please include the destination town or project corridor, required quantity and unit, preferred delivery window, and any site offloading requirements (such as bulk tanker discharge access or drum handling facilities).',
  },
  {
    id: 'faq-construction',
    category: 'Construction Enquiries',
    question: 'What types of construction enquiries can we submit?',
    answer:
      'You can submit enquiries covering road construction, civil construction, infrastructure development, commercial construction, site preparation, building construction, or construction material supply requirements. Management reviews each scope directly with the client.',
  },
  {
    id: 'faq-contact-hours',
    category: 'Contact Information',
    question: 'Where is Agerop Ghana Limited located and what are the working hours?',
    answer:
      'Public directory records list Agerop Ghana Limited in Adenta, Accra, Ghana (Postal Address: P.O. Box 5840, Accra-North), with working hours Monday to Friday, 8:00 am to 5:00 pm. Please call +233 24 564 8598 or +233 27 930 7750 to confirm appointments.',
  },
];
