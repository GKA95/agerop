import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/src/components/PageHeader';
import { Reveal } from '@/src/components/Reveal';
import { AppLink } from '@/src/context/RouterContext';
import { INDUSTRIES_SERVED } from '@/src/data/catalog';

export function IndustriesPage() {
  return (
    <div>
      <PageHeader
        kicker="Target Customer Sectors"
        title="Industries Served"
        subtitle="Potential customer sectors across Ghana’s construction, infrastructure, logistics, and corporate procurement landscape — presented as target sectors rather than verified client endorsements."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products & Services', to: '/services' },
          { label: 'Industries Served' },
        ]}
      />

      <section className="bg-[#F4F5F7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 border border-slate-200 bg-white p-6 text-sm text-[#1F2937]">
            <strong className="font-semibold text-[#081C2C]">Demonstration Transparency Note:</strong>{' '}
            The sectors below outline organizations Agerop Ghana Limited’s services are structured to support. They do not imply verified government contracts, client logos, or active corporate partnerships.
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES_SERVED.map((item, idx) => (
              <Reveal key={item.sector} delay={idx * 0.03}>
                <div className="flex h-full flex-col justify-between border border-slate-200 bg-white p-6">
                  <div>
                    <p className="font-mono text-xs text-[#64748B] tabular-nums">
                      0{idx + 1} · Target Sector
                    </p>
                    <h2 className="mt-2 font-heading text-xl font-bold text-[#081C2C]">
                      {item.sector}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#1F2937]">
                      {item.focus}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <AppLink
                      to="/quotation"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#081C2C] hover:text-[#F4A900]"
                    >
                      Start Sector Enquiry
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </AppLink>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
