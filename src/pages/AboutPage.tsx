import { ArrowRight, ArrowUpRight, Building2, Clock, MapPin, Phone, Users } from 'lucide-react';
import { PageHeader } from '@/src/components/PageHeader';
import { Reveal } from '@/src/components/Reveal';
import { SafeImage } from '@/src/components/SafeImage';
import { COMPANY_CONFIG, INDUSTRIAL_IMAGES } from '@/src/config/company';
import { AppLink } from '@/src/context/RouterContext';

export function AboutPage() {
  return (
    <div>
      <PageHeader
        kicker="Corporate Profile"
        title="About Agerop Ghana Limited"
        subtitle="A Ghanaian enterprise established in 2007 with publicly listed activities spanning bitumen supply, oil supply, industrial haulage, construction, and general business services."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F4A900]">
                Publicly Listed Profile
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#081C2C]">
                {COMPANY_CONFIG.slogan}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#1F2937]">
                {COMPANY_CONFIG.companyName} ({COMPANY_CONFIG.brandName}) was established in{' '}
                {COMPANY_CONFIG.established} in {COMPANY_CONFIG.location}. Public business directory records list the company across road infrastructure supply, oil supply, haulage, construction, and general business services.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#64748B]">
                In keeping with strict accuracy standards for this personalized client demonstration by{' '}
                {COMPANY_CONFIG.developer.name}, all historical directory information is presented subject to confirmation by company management. No unverified licences, certifications, project counts, or financial metrics are displayed.
              </p>

              <div className="mt-8 border border-slate-200 bg-[#F4F5F7] p-6">
                <h3 className="font-heading text-base font-bold text-[#081C2C]">
                  Listed Directory Record (Subject to Owner Confirmation)
                </h3>
                <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A900]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-[#64748B]">Listed Manager</dt>
                      <dd className="font-semibold text-[#081C2C]">{COMPANY_CONFIG.listedManager}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A900]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-[#64748B]">Listed Workforce Range</dt>
                      <dd className="font-semibold text-[#081C2C] tabular-nums">
                        {COMPANY_CONFIG.listedEmployees} employees
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A900]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-[#64748B]">Location &amp; Postal Address</dt>
                      <dd className="font-semibold text-[#081C2C]">
                        {COMPANY_CONFIG.location} · {COMPANY_CONFIG.postalAddress}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A900]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-[#64748B]">Listed Working Hours</dt>
                      <dd className="font-semibold text-[#081C2C]">{COMPANY_CONFIG.workingHours}</dd>
                    </div>
                  </div>
                </dl>

                <a
                  href={COMPANY_CONFIG.businessReferenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#081C2C] underline decoration-[#F4A900] underline-offset-4 hover:text-[#64748B]"
                >
                  View Public Business Directory Reference
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SafeImage
                src={INDUSTRIAL_IMAGES.roadHero.src}
                alt={INDUSTRIAL_IMAGES.roadHero.alt}
                illustrativeLabel={INDUSTRIAL_IMAGES.roadHero.illustrativeNote}
                aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-[#F4F5F7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="border border-slate-200 bg-white p-7">
                <p className="font-mono text-xs text-[#64748B]">01</p>
                <h3 className="mt-2 font-heading text-xl font-bold text-[#081C2C]">
                  Listed Core Activities
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#1F2937]">
                  Bitumen supply, oil supply, industrial haulage, construction services, and general business services tailored for corporate and infrastructure procurement.
                </p>
              </div>
              <div className="border border-slate-200 bg-white p-7">
                <p className="font-mono text-xs text-[#64748B]">02</p>
                <h3 className="mt-2 font-heading text-xl font-bold text-[#081C2C]">
                  Transparent Demonstration Scope
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#1F2937]">
                  Authentic company project records, verified fleet figures, official safety data sheets, and confirmed email/WhatsApp channels can be populated immediately upon management sign-off.
                </p>
              </div>
              <div className="border border-slate-200 bg-white p-7">
                <p className="font-mono text-xs text-[#64748B]">03</p>
                <h3 className="mt-2 font-heading text-xl font-bold text-[#081C2C]">
                  Direct Engagement
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#1F2937]">
                  Reach the office directly on {COMPANY_CONFIG.primaryTelephone} or{' '}
                  {COMPANY_CONFIG.secondaryTelephone}, or prepare an enquiry via the interactive quotation system.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <AppLink
              to="/services"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#081C2C] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#F4A900] hover:text-[#081C2C]"
            >
              Explore Products &amp; Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
            <a
              href={COMPANY_CONFIG.primaryTelephoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#081C2C] transition-colors hover:bg-[#081C2C] hover:text-white"
            >
              <Phone className="h-4 w-4 text-[#F4A900]" aria-hidden="true" />
              {COMPANY_CONFIG.primaryTelephone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
