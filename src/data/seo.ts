export interface PageSeo {
  title: string;
  description: string;
  keywords: string;
}

export const ROUTE_SEO: Record<string, PageSeo> = {
  '/': {
    title: 'Agerop Ghana Limited | Bitumen Supply, Haulage and Construction',
    description:
      'Agerop Ghana Limited (est. 2007) — corporate demonstration showcasing bitumen supply, oil supply, industrial haulage, construction, and general business services in Ghana.',
    keywords:
      'Agerop Ghana Limited, Bitumen suppliers in Ghana, Bitumen haulage Ghana, Construction company in Ghana, Oil supply Ghana',
  },
  '/about': {
    title: 'About Us | Agerop Ghana Limited',
    description:
      'Learn about Agerop Ghana Limited, established in 2007 in Adenta, Accra, Ghana, with listed activities across bitumen supply, oil supply, haulage, construction, and general supplies.',
    keywords: 'Agerop Ghana Limited, Adenta Accra construction company, Eric Opoku Agyemang, Ghanaian industrial supply',
  },
  '/services': {
    title: 'Products and Services | Agerop Ghana Limited',
    description:
      'Explore Agerop Ghana Limited’s publicly listed business areas: bitumen supply and haulage, oil supply and haulage, construction services, and general supplies.',
    keywords: 'Bitumen supply Ghana, Industrial haulage Ghana, Construction company in Ghana, Oil supply Ghana',
  },
  '/bitumen-supply': {
    title: 'Bitumen Supply (AC 20, AC 10 & Emulsion) | Agerop Ghana Limited',
    description:
      'Industrial bitumen product catalogue featuring Bitumen AC 20, Bitumen AC 10, and Bitumen Emulsion for road and infrastructure projects in Ghana.',
    keywords: 'Bitumen AC 20 Ghana, Bitumen AC 10 Ghana, Bitumen emulsion Ghana, Bitumen suppliers in Ghana',
  },
  '/oil-supply-and-haulage': {
    title: 'Oil Supply and Industrial Haulage | Agerop Ghana Limited',
    description:
      'Corporate oil supply enquiries, industrial haulage coordination, and delivery scheduling support across Ghana.',
    keywords: 'Oil supply Ghana, Industrial haulage Ghana, Bitumen haulage Ghana, Commercial transport Ghana',
  },
  '/construction': {
    title: 'Construction Services | Agerop Ghana Limited',
    description:
      'Road construction, civil works, commercial building, and site preparation enquiry intake plus an illustrative road construction stages guide.',
    keywords: 'Construction company in Ghana, Infrastructure construction Ghana, Road construction Ghana',
  },
  '/general-supplies': {
    title: 'General Supplies and Business Services | Agerop Ghana Limited',
    description:
      'Corporate procurement support, construction material sourcing, and general business services across Ghana.',
    keywords: 'General supplies Ghana, Industrial procurement Ghana, Construction materials Accra',
  },
  '/projects-and-gallery': {
    title: 'Projects and Gallery | Agerop Ghana Limited',
    description:
      'Illustrative Ghanaian road infrastructure, bitumen logistics, industrial haulage, and civil construction photography gallery.',
    keywords: 'Ghana road infrastructure gallery, Asphalt construction Ghana, Industrial haulage Ghana',
  },
  '/industries-served': {
    title: 'Industries Served | Agerop Ghana Limited',
    description:
      'Target sectors served by Agerop Ghana Limited including road contractors, construction companies, infrastructure developers, and corporate procurement teams.',
    keywords: 'Road contractors Ghana, Infrastructure developers Ghana, Corporate procurement Ghana',
  },
  '/quotation': {
    title: 'Request a Quotation | Agerop Ghana Limited',
    description:
      'Interactive multi-step supply and construction quotation request system for bitumen, oil supply, haulage, construction, and general supplies.',
    keywords: 'Bitumen quotation Ghana, Construction quote Accra, Haulage enquiry Ghana',
  },
  '/resources': {
    title: 'Resources and FAQs | Agerop Ghana Limited',
    description:
      'Educational guides on bitumen grades, asphalt road construction, industrial supply planning, and frequently asked questions.',
    keywords: 'Bitumen AC 20 guide, Bitumen emulsion guide, Road construction Ghana FAQs',
  },
  '/contact': {
    title: 'Contact Us | Agerop Ghana Limited',
    description:
      'Contact Agerop Ghana Limited in Adenta, Accra, Ghana (P.O. Box 5840, Accra-North) by phone, enquiry form, or provisional WhatsApp routing.',
    keywords: 'Contact Agerop Ghana Limited, Adenta Accra, +233 24 564 8598',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Agerop Ghana Limited',
    description:
      'Privacy and client demonstration data handling notice for the Agerop Ghana Limited corporate website demonstration.',
    keywords: 'Privacy policy Agerop Ghana Limited',
  },
};
