import { ArrowRight, Check, Phone } from 'lucide-react';
import { HeroSlider } from '@/src/components/HeroSlider';
import { Reveal } from '@/src/components/Reveal';
import { SafeImage } from '@/src/components/SafeImage';
import { COMPANY_CONFIG, INDUSTRIAL_IMAGES } from '@/src/config/company';
import { AppLink } from '@/src/context/RouterContext';
import { SERVICE_OVERVIEWS } from '@/src/data/catalog';

const COMPANY_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Established in 2007',
    detail: 'Publicly listed Ghanaian enterprise operating from Adenta, Accra.',
  },
  {
    index: '02',
    title: 'Bitumen Supply and Haulage',
    detail: 'Bitumen AC 20, Bitumen AC 10, and Bitumen Emulsion enquiries.',
  },
  {
    index: '03',
    title: 'Construction Services',
    detail: 'Structured intake for road, civil, commercial, and site works.',
  },
  {
    index: '04',
    title: 'Industrial Supply Solutions',
    detail: 'Oil supply, commercial haulage, and general business services.',
  },
];

const PROPOSED_VALUES = [
  {
    title: 'Professionalism',
    description:
      'Clear, accountable corporate engagement from initial supply enquiry through schedule confirmation.',
  },
  {
    title: 'Reliability',
    description:
      'Planning supply and haulage coordination around practical site timelines and delivery requirements.',
  },
  {
    title: 'Responsible Operations',
    description:
      'Respect for protective site standards, safe cargo handling, and transparent business practices.',
  },
  {
    title: 'Customer-Focused Communication',
    description:
      'Direct telephone and structured quotation communication with procurement and engineering teams.',
  },
  {
    title: 'Quality-Conscious Service Delivery',
    description:
      'Aligning material enquiries and documentation reviews against each client’s stated project specifications.',
  },
  {
    title: 'Attention to Project Requirements',
    description:
      'Recognizing that road, civil, and industrial sites require tailored quantities, locations, and timing.',
  },
];

export function HomePage() {
  return (
    <div>
      {/* Hero Slider */}
      <HeroSlider />

      {/* Company Highlights Strip */}
      <section aria-label="Company Highlights" className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {COMPANY_HIGHLIGHTS.map((item) => (
            <div key={item.index} className="px-6 py-6">
              <p className="font-mono text-xs font-medium text-[#64748B] tabular-nums">
                {item.index}
              </p>
              <h2 className="mt-1.5 font-heading text-lg font-bold text-[#081C2C]">
                {item.title}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[#64748B]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Company Introduction Split-Screen */}
      <section className="bg-[#F4F5F7] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 overflow-hidden border border-slate-200 bg-white lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-6 lg:p-12">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F4A900]">
                  Company Introduction · Subject to Owner Confirmation
                </p>
                <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#081C2C] sm:text-4xl">
                  Agerop Ghana Limited
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#1F2937]">
                  Established in {COMPANY_CONFIG.established} and located in {COMPANY_CONFIG.location},{' '}
                  {COMPANY_CONFIG.companyName} is a Ghanaian enterprise with publicly listed activities across bitumen supply, oil supply, haulage, construction, and general business services.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#64748B]">
                  This corporate demonstration brings together product information, structured quotation workflows, and direct communication tools designed to support contractors, infrastructure developers, and corporate procurement teams across Ghana.
                </p>

                <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-slate-200 pt-6 text-sm">
                  <div>
                    <dt className="text-xs font-medium text-[#64748B]">Established</dt>
                    <dd className="mt-1 font-heading text-lg font-bold text-[#081C2C] tabular-nums">
                      {COMPANY_CONFIG.established}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#64748B]">Location</dt>
                    <dd className="mt-1 font-heading text-lg font-bold text-[#081C2C]">
                      {COMPANY_CONFIG.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#64748B]">Listed Management</dt>
                    <dd className="mt-1 font-semibold text-[#1F2937]">
                      {COMPANY_CONFIG.listedManager}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#64748B]">Working Hours</dt>
                    <dd className="mt-1 font-semibold text-[#1F2937]">
                      Mon–Fri, 8 am – 5 pm
                    </dd>
                  </div>
                </dl>

                <div className="mt-8 flex flex-wrap gap-3">
                  <AppLink
                    to="/about"
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#081C2C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#F4A900] hover:text-[#081C2C]"
                  >
                    Company Profile
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </AppLink>
                  <AppLink
                    to="/quotation"
                    className="inline-flex min-h-[44px] items-center border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#081C2C] transition-colors hover:bg-[#F4F5F7]"
                  >
                    Request a Quotation
                  </AppLink>
                </div>
              </div>

              <div className="lg:col-span-6">
                <SafeImage
                  src={INDUSTRIAL_IMAGES.civilConstruction.src}
                  alt={INDUSTRIAL_IMAGES.civilConstruction.alt}
                  illustrativeLabel={INDUSTRIAL_IMAGES.civilConstruction.illustrativeNote}
                  aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Products and Services Overview */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F4A900]">
                Core Business Lines
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#081C2C] sm:text-4xl">
                Products and Services Overview
              </h2>
            </div>
            <AppLink
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#081C2C] hover:text-[#F4A900] transition-colors"
            >
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="mt-12 space-y-12">
            {SERVICE_OVERVIEWS.map((service, idx) => {
              const imageFirst = idx % 2 === 1;
              return (
                <Reveal key={service.id}>
                  <article className="grid grid-cols-1 overflow-hidden border border-slate-200 bg-[#F4F5F7] lg:grid-cols-12 lg:items-stretch">
                    <div className={`lg:col-span-6 ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                      <SafeImage
                        src={service.image.src}
                        alt={service.image.alt}
                        illustrativeLabel={service.image.illustrativeNote}
                        aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto"
                        className="transition-transform duration-500 hover:scale-[1.02]"
                      />
                    </div>

                    <div
                      className={`flex flex-col justify-center bg-white p-8 sm:p-10 lg:col-span-6 ${
                        imageFirst ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <span className="font-mono text-xs font-medium text-[#64748B] tabular-nums">
                        {service.index}. Service Division
                      </span>
                      <h3 className="mt-2 font-heading text-2xl font-bold text-[#081C2C] sm:text-3xl">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[#1F2937]">
                        {service.summary}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-slate-200 pt-5 text-sm text-[#64748B]">
                        {service.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A900]" aria-hidden="true" />
                            <span className="text-[#1F2937]">{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 flex flex-wrap gap-3">
                        <AppLink
                          to={service.route}
                          className="inline-flex min-h-[44px] items-center gap-2 border border-[#081C2C] px-5 py-2.5 text-sm font-semibold text-[#081C2C] transition-colors hover:bg-[#081C2C] hover:text-white"
                        >
                          Learn More
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </AppLink>
                        <AppLink
                          to={`/quotation?service=${service.quotationServiceKey}`}
                          className="inline-flex min-h-[44px] items-center bg-[#F4A900] px-5 py-2.5 text-sm font-bold text-[#081C2C] transition-colors hover:bg-[#081C2C] hover:text-white"
                        >
                          Request a Quotation
                        </AppLink>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose AGEROP */}
      <section className="border-t border-slate-200 bg-[#F4F5F7] py-16 industrial-grid lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F4A900]">
              Proposed Corporate Values
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#081C2C] sm:text-4xl">
              Why Choose AGEROP?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#64748B]">
              Core operational principles proposed to guide procurement engagements, haulage coordination, and construction enquiries across Ghana.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROPOSED_VALUES.map((val, i) => (
              <Reveal key={val.title} delay={i * 0.04}>
                <div className="h-full border border-slate-200 bg-white p-7 transition-colors hover:border-[#081C2C]">
                  <p className="font-mono text-xs font-medium text-[#64748B] tabular-nums">
                    0{i + 1}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-bold text-[#081C2C]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#1F2937]">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="bg-[#081C2C] py-16 text-white industrial-grid-dark lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F4A900]">
                Direct Corporate Enquiries
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Looking for a Construction or Industrial Supply Partner?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Submit a detailed supply or project enquiry through our structured quotation workflow or speak directly with our team during working hours ({COMPANY_CONFIG.workingHours}).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <AppLink
                to="/quotation"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#F4A900] px-7 py-3 text-sm font-bold text-[#081C2C] whitespace-nowrap transition-colors hover:bg-white"
              >
                Request a Quotation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </AppLink>
              <a
                href={COMPANY_CONFIG.primaryTelephoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-white/30 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-[#F4A900] hover:text-[#F4A900]"
              >
                <Phone className="h-4 w-4 text-[#F4A900]" aria-hidden="true" />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
