import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/src/components/PageHeader';
import { Reveal } from '@/src/components/Reveal';
import { RoadTimeline } from '@/src/components/RoadTimeline';
import { SafeImage } from '@/src/components/SafeImage';
import { INDUSTRIAL_IMAGES } from '@/src/config/company';
import { AppLink } from '@/src/context/RouterContext';
import { CONSTRUCTION_ENQUIRY_CATEGORIES } from '@/src/data/catalog';

export function ConstructionPage() {
  return (
    <div>
      <PageHeader
        kicker="Civil & Infrastructure"
        title="Construction Services"
        subtitle="Proposed construction enquiry categories for road, civil, commercial, and site preparation works across Ghana, accompanied by an illustrative road construction guide."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products & Services', to: '/services' },
          { label: 'Construction Services' },
        ]}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F4A900]">
                Proposed Enquiry Categories
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#081C2C]">
                Project Scope Intake for Infrastructure and Civil Works
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#1F2937]">
                Agerop Ghana Limited’s listed activities include construction services. The categories below are structured as proposed enquiry pathways so project sponsors, consultants, and contractors can specify project scope and location pending formal scope confirmation by management.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <AppLink
                  to="/quotation?service=construction"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#F4A900] px-6 py-2.5 text-sm font-bold text-[#081C2C] transition-colors hover:bg-[#081C2C] hover:text-white"
                >
                  Submit Construction Enquiry
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </AppLink>
                <AppLink
                  to="/bitumen-supply"
                  className="inline-flex min-h-[44px] items-center border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#081C2C] transition-colors hover:bg-[#F4F5F7]"
                >
                  View Bitumen Catalogue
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

          {/* 7 Proposed Construction Enquiry Categories */}
          <div className="mt-16">
            <h2 className="font-heading text-2xl font-bold text-[#081C2C] sm:text-3xl">
              Construction Enquiry Categories
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Select a category below to start a pre-populated construction enquiry in the quotation workflow.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {CONSTRUCTION_ENQUIRY_CATEGORIES.map((category, idx) => (
                <Reveal key={category.id} delay={idx * 0.03}>
                  <div className="flex h-full flex-col justify-between border border-slate-200 bg-[#F4F5F7] p-6">
                    <div>
                      <p className="font-mono text-xs text-[#64748B] tabular-nums">
                        0{idx + 1} · Enquiry Category
                      </p>
                      <h3 className="mt-2 font-heading text-xl font-bold text-[#081C2C]">
                        {category.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#1F2937]">
                        {category.description}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-200">
                      <AppLink
                        to={`/quotation?service=construction&projectType=${encodeURIComponent(category.title)}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#081C2C] hover:text-[#F4A900] transition-colors"
                      >
                        Enquire About {category.title}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </AppLink>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Illustrative Road Construction Timeline */}
      <section className="border-t border-slate-200 bg-[#F4F5F7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RoadTimeline />
        </div>
      </section>
    </div>
  );
}
