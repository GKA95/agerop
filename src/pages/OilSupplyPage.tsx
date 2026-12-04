import { ArrowRight, Calendar, MapPin, Phone, Truck } from 'lucide-react';
import { PageHeader } from '@/src/components/PageHeader';
import { Reveal } from '@/src/components/Reveal';
import { SafeImage } from '@/src/components/SafeImage';
import { COMPANY_CONFIG, INDUSTRIAL_IMAGES } from '@/src/config/company';
import { AppLink } from '@/src/context/RouterContext';

const OIL_HAULAGE_PILLARS = [
  {
    icon: Truck,
    title: 'Oil Supply Enquiries',
    description:
      'Structured corporate intake for oil supply discussions aligned to commercial and project site requirements, without unverified product claims.',
  },
  {
    icon: Truck,
    title: 'Industrial Transportation Enquiries',
    description:
      'Coordination of heavy-duty industrial haulage along Ghana’s primary commercial highways and regional construction corridors.',
  },
  {
    icon: MapPin,
    title: 'Delivery Location Requirements',
    description:
      'Site-specific route planning reviewing destination coordinates, road access conditions, and offloading readiness at the receiving yard.',
  },
  {
    icon: Calendar,
    title: 'Supply Scheduling Discussions',
    description:
      'Collaborative dispatch scheduling so bulk deliveries align smoothly with contractor paving windows and plant operations.',
  },
];

export function OilSupplyPage() {
  return (
    <div>
      <PageHeader
        kicker="Logistics & Supply"
        title="Oil Supply and Haulage"
        subtitle="Corporate procurement enquiries for oil supply coordination and heavy-duty industrial haulage across Ghana."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products & Services', to: '/services' },
          { label: 'Oil Supply & Haulage' },
        ]}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6">
              <SafeImage
                src={INDUSTRIAL_IMAGES.haulageFleet.src}
                alt={INDUSTRIAL_IMAGES.haulageFleet.alt}
                illustrativeLabel={INDUSTRIAL_IMAGES.haulageFleet.illustrativeNote}
                aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F4A900]">
                Corporate Procurement &amp; Transport
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#081C2C]">
                Structured Supply and Haulage Coordination
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#1F2937]">
                {COMPANY_CONFIG.companyName} is publicly listed for oil supply and haulage services. Our corporate enquiry workflow enables procurement officers, site managers, and commercial partners to submit delivery locations, volume requirements, and preferred scheduling windows directly for management review.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
                Specific fuel classifications, regulatory permits, and active vehicle capacities are confirmed directly by company management upon enquiry rather than assumed on this demonstration site.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <AppLink
                  to="/quotation?service=oil"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#F4A900] px-6 py-2.5 text-sm font-bold text-[#081C2C] transition-colors hover:bg-[#081C2C] hover:text-white"
                >
                  Request Supply Quotation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </AppLink>
                <AppLink
                  to="/quotation?service=haulage"
                  className="inline-flex min-h-[44px] items-center border border-[#081C2C] px-5 py-2.5 text-sm font-semibold text-[#081C2C] transition-colors hover:bg-[#081C2C] hover:text-white"
                >
                  Haulage Service Enquiry
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-[#F4F5F7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold text-[#081C2C] sm:text-3xl">
              Key Enquiry &amp; Procurement Areas
            </h2>
            <p className="mt-2 text-base text-[#64748B]">
              Share clear operational parameters so our team can evaluate route feasibility and supply scheduling efficiently.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {OIL_HAULAGE_PILLARS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="h-full border border-slate-200 bg-white p-7">
                  <p className="font-mono text-xs text-[#64748B]">0{idx + 1}</p>
                  <h3 className="mt-2 font-heading text-xl font-bold text-[#081C2C]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#1F2937]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 border border-slate-200 bg-[#081C2C] p-8 text-white sm:flex sm:items-center sm:justify-between">
            <div>
              <h3 className="font-heading text-xl font-bold text-white">
                Corporate Procurement Enquiries
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Discuss recurring supply schedules, destination corridors, and quotation terms directly with our office.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3 sm:mt-0 shrink-0">
              <AppLink
                to="/quotation?service=oil"
                className="inline-flex min-h-[44px] items-center bg-[#F4A900] px-5 py-2.5 text-sm font-bold text-[#081C2C] hover:bg-white"
              >
                Request Supply Quotation
              </AppLink>
              <a
                href={COMPANY_CONFIG.primaryTelephoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 border border-white/30 px-4 py-2.5 text-sm font-semibold text-white hover:border-[#F4A900]"
              >
                <Phone className="h-4 w-4 text-[#F4A900]" aria-hidden="true" />
                Call Office
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
