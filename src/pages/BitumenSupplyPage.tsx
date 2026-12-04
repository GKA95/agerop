import { useState } from 'react';
import { ArrowRight, Check, FileText, Info, X } from 'lucide-react';
import { PageHeader } from '@/src/components/PageHeader';
import { Reveal } from '@/src/components/Reveal';
import { SafeImage } from '@/src/components/SafeImage';
import { COMPANY_CONFIG } from '@/src/config/company';
import { AppLink } from '@/src/context/RouterContext';
import { BITUMEN_PRODUCTS, type BitumenProduct } from '@/src/data/catalog';

export function BitumenSupplyPage() {
  const [infoProduct, setInfoProduct] = useState<BitumenProduct | null>(null);

  return (
    <div>
      <PageHeader
        kicker="Bitumen Product Catalogue"
        title="Bitumen Supply and Haulage"
        subtitle="Publicly listed bitumen products for road construction and infrastructure development across Ghana, featuring Bitumen AC 20, Bitumen AC 10, and Bitumen Emulsion."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products & Services', to: '/services' },
          { label: 'Bitumen Supply' },
        ]}
      />

      <section className="bg-[#F4F5F7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <h2 className="font-heading text-2xl font-bold text-[#081C2C] sm:text-3xl">
              Listed Bitumen Products
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#64748B]">
              Product applications below provide general engineering context. Applicable project specifications, packaging formats, and batch documentation are confirmed directly with Agerop Ghana Limited during quotation review.
            </p>
          </div>

          <div className="space-y-10">
            {BITUMEN_PRODUCTS.map((product, index) => (
              <Reveal key={product.id}>
                <article className="grid grid-cols-1 overflow-hidden border border-slate-200 bg-white lg:grid-cols-12 lg:items-stretch">
                  <div className="lg:col-span-5">
                    <SafeImage
                      src={product.image.src}
                      alt={product.image.alt}
                      illustrativeLabel={product.image.illustrativeNote}
                      aspectClassName="aspect-[4/3] lg:h-full lg:aspect-auto"
                    />
                  </div>

                  <div className="flex flex-col justify-between p-8 lg:col-span-7 lg:p-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                        <span className="font-mono tabular-nums">0{index + 1}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.categoryLabel}</span>
                      </div>
                      <h3 className="mt-2 font-heading text-2xl font-bold text-[#081C2C] sm:text-3xl">
                        {product.name}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[#1F2937]">
                        {product.description}
                      </p>

                      <div className="mt-6 border-t border-slate-200 pt-5">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                          Typical Applications
                        </h4>
                        <ul className="mt-3 space-y-2 text-sm text-[#1F2937]">
                          {product.typicalApplications.map((app) => (
                            <li key={app} className="flex items-start gap-2.5">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A900]" aria-hidden="true" />
                              <span>{app}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-4 text-xs leading-relaxed text-[#64748B]">
                          {product.handlingNotes}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <AppLink
                        to={`/quotation?service=bitumen&product=${encodeURIComponent(product.name)}`}
                        className="inline-flex min-h-[44px] items-center gap-2 bg-[#F4A900] px-5 py-2.5 text-sm font-bold text-[#081C2C] transition-colors hover:bg-[#081C2C] hover:text-white"
                      >
                        Request a Supply Quotation
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </AppLink>
                      <button
                        type="button"
                        onClick={() => setInfoProduct(product)}
                        className="inline-flex min-h-[44px] items-center gap-2 border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#081C2C] transition-colors hover:bg-[#F4F5F7]"
                      >
                        <Info className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                        Request Product Information
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Prepared Technical Data Sheet & Safety Documentation Section */}
          <div className="mt-14 border border-slate-200 bg-white p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F4A900]">
                  Documentation Repository
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-[#081C2C]">
                  Technical Data Sheets (TDS) and Safety Documentation
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#1F2937]">
                  This section is prepared to host official Technical Data Sheets, Safety Data Sheets (SDS), and batch compliance documentation once genuine records are supplied by Agerop Ghana Limited. No unverified viscosity figures, laboratory standards, or stock quantities are published during this demonstration.
                </p>
              </div>
              <AppLink
                to="/quotation?service=bitumen"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center bg-[#081C2C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#F4A900] hover:text-[#081C2C]"
              >
                Request Documentation with Quote
              </AppLink>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 md:grid-cols-3">
              {BITUMEN_PRODUCTS.map((product) => (
                <div key={product.id} className="border border-slate-200 bg-[#F4F5F7] p-5">
                  <div className="flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                    <h3 className="font-heading text-base font-bold text-[#081C2C]">
                      {product.name}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                    Official TDS &amp; SDS documentation awaiting company upload. Available on request via corporate quotation review.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Information Modal */}
      {infoProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-info-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <div className="w-full max-w-lg border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F4A900]">
                  Product Information Enquiry
                </p>
                <h2 id="product-info-title" className="mt-1 font-heading text-2xl font-bold text-[#081C2C]">
                  {infoProduct.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setInfoProduct(null)}
                aria-label="Close modal"
                className="p-1 text-[#64748B] hover:text-[#081C2C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#1F2937]">
              {infoProduct.description}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#64748B]">
              To obtain confirmed grade specifications, packaging options, and current supply availability for {infoProduct.name}, please submit a supply enquiry or contact {COMPANY_CONFIG.companyName} directly on{' '}
              <a href={COMPANY_CONFIG.primaryTelephoneHref} className="font-semibold text-[#081C2C] underline">
                {COMPANY_CONFIG.primaryTelephone}
              </a>.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <AppLink
                to={`/quotation?service=bitumen&product=${encodeURIComponent(infoProduct.name)}`}
                onClick={() => setInfoProduct(null)}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center bg-[#F4A900] px-5 py-2.5 text-sm font-bold text-[#081C2C] hover:bg-[#081C2C] hover:text-white"
              >
                Proceed to Quotation Form
              </AppLink>
              <button
                type="button"
                onClick={() => setInfoProduct(null)}
                className="inline-flex min-h-[44px] items-center justify-center border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#081C2C] hover:bg-[#F4F5F7]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
