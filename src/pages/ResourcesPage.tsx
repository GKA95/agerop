import { useState } from 'react';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
import { PageHeader } from '@/src/components/PageHeader';
import { AppLink } from '@/src/context/RouterContext';
import { FAQ_ITEMS, RESOURCE_ARTICLES, type ResourceArticle } from '@/src/data/resources';

export function ResourcesPage() {
  const [activeArticle, setActiveArticle] = useState<ResourceArticle | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <div>
      <PageHeader
        kicker="Industry Guides & Questions"
        title="Resources and FAQs"
        subtitle="Practical educational guides on bitumen grades, asphalt road construction, and industrial supply planning, paired with answers to common quotation and delivery questions."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Resources & FAQs' }]}
      />

      {/* Informative Articles */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F4A900]">
              Knowledge Guides
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#081C2C]">
              Bitumen, Asphalt and Supply Logistics Guides
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {RESOURCE_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between border border-slate-200 bg-[#F4F5F7] p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#64748B]">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-heading text-xl font-bold text-[#081C2C]">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#1F2937]">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#081C2C] hover:text-[#F4A900]"
                  >
                    Read Full Guide
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="border-t border-slate-200 bg-[#F4F5F7] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F4A900]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#081C2C]">
              Supply, Quotation and Contact FAQs
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 bg-white">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F4F5F7]"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#64748B]">{faq.category}</p>
                      <span className="mt-1 block font-heading text-lg font-bold text-[#081C2C]">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#081C2C]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 bg-[#F4F5F7]/60 px-6 py-5 text-sm leading-relaxed text-[#1F2937]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-slate-200 bg-[#081C2C] p-7 text-white">
            <div>
              <h3 className="font-heading text-xl font-bold text-white">
                Ready to Prepare a Supply or Project Enquiry?
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Use the interactive quotation system to compile your project specifications.
              </p>
            </div>
            <AppLink
              to="/quotation"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#F4A900] px-6 py-2.5 text-sm font-bold text-[#081C2C] hover:bg-white"
            >
              Request a Quotation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
        >
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs text-[#64748B]">
                  {activeArticle.category} · {activeArticle.readTime}
                </p>
                <h2 id="article-modal-title" className="mt-1 font-heading text-2xl font-bold text-[#081C2C]">
                  {activeArticle.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="p-1 text-[#64748B] hover:text-[#081C2C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {activeArticle.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="font-heading text-lg font-bold text-[#081C2C]">
                    {section.heading}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#1F2937]">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-5">
              <AppLink
                to="/quotation"
                onClick={() => setActiveArticle(null)}
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#F4A900] px-5 py-2 text-sm font-bold text-[#081C2C] hover:bg-[#081C2C] hover:text-white"
              >
                Request a Quotation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </AppLink>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="inline-flex min-h-[44px] items-center border border-slate-300 px-4 py-2 text-sm font-semibold text-[#081C2C] hover:bg-[#F4F5F7]"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
