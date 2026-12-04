import { ArrowRight, Check } from 'lucide-react';
import { PageHeader } from '@/src/components/PageHeader';
import { Reveal } from '@/src/components/Reveal';
import { SafeImage } from '@/src/components/SafeImage';
import { AppLink } from '@/src/context/RouterContext';
import { SERVICE_OVERVIEWS } from '@/src/data/catalog';

export function ServicesPage() {
  return (
    <div>
      <PageHeader
        kicker="Business Divisions"
        title="Products and Services"
        subtitle="Explore Agerop Ghana Limited’s publicly listed business divisions: bitumen supply, oil supply and haulage, construction services, and general business supplies."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Products & Services' }]}
      />

      <section className="bg-[#F4F5F7] py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {SERVICE_OVERVIEWS.map((service) => (
            <Reveal key={service.id}>
              <article className="grid grid-cols-1 overflow-hidden border border-slate-200 bg-white lg:grid-cols-12 lg:items-stretch">
                <div className="lg:col-span-5">
                  <SafeImage
                    src={service.image.src}
                    alt={service.image.alt}
                    illustrativeLabel={service.image.illustrativeNote}
                    aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 lg:col-span-7 lg:p-10">
                  <p className="font-mono text-xs font-medium text-[#64748B] tabular-nums">
                    Division {service.index}
                  </p>
                  <h2 className="mt-2 font-heading text-2xl font-bold text-[#081C2C] sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#1F2937]">
                    {service.summary}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-slate-200 pt-5 text-sm text-[#1F2937]">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A900]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <AppLink
                      to={service.route}
                      className="inline-flex min-h-[44px] items-center gap-2 bg-[#081C2C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#F4A900] hover:text-[#081C2C]"
                    >
                      Explore {service.shortTitle}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </AppLink>
                    <AppLink
                      to={`/quotation?service=${service.quotationServiceKey}`}
                      className="inline-flex min-h-[44px] items-center border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#081C2C] transition-colors hover:bg-[#F4F5F7]"
                    >
                      Request a Quotation
                    </AppLink>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          <div className="border border-slate-200 bg-white p-8 sm:flex sm:items-center sm:justify-between">
            <div>
              <h3 className="font-heading text-xl font-bold text-[#081C2C]">
                Target Customer Sectors Across Ghana
              </h3>
              <p className="mt-1 text-sm text-[#64748B]">
                Review the road contractors, infrastructure developers, and corporate procurement teams we aim to support.
              </p>
            </div>
            <AppLink
              to="/industries-served"
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 bg-[#F4A900] px-5 py-2.5 text-sm font-bold text-[#081C2C] whitespace-nowrap transition-colors hover:bg-[#081C2C] hover:text-white sm:mt-0"
            >
              View Industries Served
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
