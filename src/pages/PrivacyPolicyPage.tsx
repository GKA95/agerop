import { PageHeader } from '@/src/components/PageHeader';
import { COMPANY_CONFIG } from '@/src/config/company';
import { AppLink } from '@/src/context/RouterContext';

export function PrivacyPolicyPage() {
  return (
    <div>
      <PageHeader
        kicker="Corporate Governance & Privacy"
        title="Privacy Policy"
        subtitle="How enquiry information is handled within this client demonstration website for Agerop Ghana Limited."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8 text-sm leading-relaxed text-[#1F2937]">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#081C2C]">
              1. Client Demonstration Notice
            </h2>
            <p className="mt-2">
              This website is a personalized corporate demonstration prepared by{' '}
              {COMPANY_CONFIG.developer.name} for {COMPANY_CONFIG.companyName}. Search engine indexing is disabled during demonstration review.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#081C2C]">
              2. Browser-Local Form Processing
            </h2>
            <p className="mt-2">
              Information entered into the Request a Quotation workflow or Contact Enquiry form is processed exclusively within your browser session to generate a copyable enquiry summary. No user accounts, tracking databases, or hidden background transmissions are active in this demonstration.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#081C2C]">
              3. External Links and Communication Channels
            </h2>
            <p className="mt-2">
              Choosing to place a telephone call, view the Adenta area search on Google Maps, or explicitly confirm continuation to the provisional WhatsApp link opens your device’s native dialer or the respective external service subject to their own privacy terms.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#081C2C]">
              4. Contact Regarding Information Updates
            </h2>
            <p className="mt-2">
              Questions regarding company records or privacy preferences may be directed to{' '}
              {COMPANY_CONFIG.companyName}, {COMPANY_CONFIG.location} ({COMPANY_CONFIG.postalAddress}) via{' '}
              <a href={COMPANY_CONFIG.primaryTelephoneHref} className="font-semibold text-[#081C2C] underline">
                {COMPANY_CONFIG.primaryTelephone}
              </a>
              .
            </p>
          </div>

          <div className="border-t border-slate-200 pt-6">
            <AppLink
              to="/contact"
              className="inline-flex min-h-[44px] items-center bg-[#081C2C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#F4A900] hover:text-[#081C2C]"
            >
              Return to Contact Us
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
