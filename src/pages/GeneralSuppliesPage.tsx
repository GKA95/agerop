import { ArrowRight, Check } from 'lucide-react';
import { PageHeader } from '@/src/components/PageHeader';
import { SafeImage } from '@/src/components/SafeImage';
import { INDUSTRIAL_IMAGES } from '@/src/config/company';
import { AppLink } from '@/src/context/RouterContext';

const GENERAL_SUPPLY_AREAS = [
  'Industrial site consumables and operational hardware enquiries',
  'Construction support materials and packaged bitumen drum coordination',
  'Corporate procurement sourcing aligned to formal tender or RFQ lists',
  'Scheduled warehouse-to-site delivery discussions across Greater Accra and beyond',
];

export function GeneralSuppliesPage() {
  return (
    <div>
      <PageHeader
        kicker="Corporate Procurement"
        title="General Supplies and Business Services"
        subtitle="Responsive general supplies and business coordination for contractors, commercial facilities, and corporate procurement offices in Ghana."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products & Services', to: '/services' },
          { label: 'General Supplies' },
        ]}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6">
              <SafeImage
                src={INDUSTRIAL_IMAGES.bitumenDrums.src}
                alt={INDUSTRIAL_IMAGES.bitumenDrums.alt}
                illustrativeLabel={INDUSTRIAL_IMAGES.bitumenDrums.illustrativeNote}
                aspectClassName="aspect-[4/3] lg:h-full lg:aspect-auto"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F4A900]">
                Business Support Services
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#081C2C]">
                Dependable Material Sourcing and Coordination
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#1F2937]">
                Alongside bitumen supply, oil supply, haulage, and construction activities, Agerop Ghana Limited is listed for general business services and supplies. Procurement teams can submit itemized requirement lists for direct management evaluation.
              </p>

              <ul className="mt-6 space-y-3 border-t border-slate-200 pt-6 text-sm text-[#1F2937]">
                {GENERAL_SUPPLY_AREAS.map((area) => (
                  <li key={area} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A900]" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <AppLink
                  to="/quotation?service=general"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#F4A900] px-6 py-2.5 text-sm font-bold text-[#081C2C] transition-colors hover:bg-[#081C2C] hover:text-white"
                >
                  Request General Supply Quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </AppLink>
                <AppLink
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#081C2C] transition-colors hover:bg-[#F4F5F7]"
                >
                  Contact Our Team
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
