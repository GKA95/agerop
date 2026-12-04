import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { AgeropLogo } from '@/src/components/AgeropLogo';
import { COMPANY_CONFIG } from '@/src/config/company';
import { AppLink } from '@/src/context/RouterContext';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#081C2C] bg-[#081C2C] pb-20 text-slate-300 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Company Column */}
          <div className="lg:col-span-4">
            <AppLink to="/" className="inline-block">
              <AgeropLogo variant="light" />
            </AppLink>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {COMPANY_CONFIG.companyName} — Established {COMPANY_CONFIG.established}. {COMPANY_CONFIG.slogan}
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-slate-300">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A900]" aria-hidden="true" />
                <span>
                  {COMPANY_CONFIG.location} · {COMPANY_CONFIG.postalAddress}
                </span>
              </p>
              <p className="flex items-center gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-[#F4A900]" aria-hidden="true" />
                <a
                  href={COMPANY_CONFIG.primaryTelephoneHref}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_CONFIG.primaryTelephone}
                </a>
                <span aria-hidden="true" className="text-slate-500">/</span>
                <a
                  href={COMPANY_CONFIG.secondaryTelephoneHref}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_CONFIG.secondaryTelephone}
                </a>
              </p>
              <p className="text-xs text-slate-400">
                Working Hours: {COMPANY_CONFIG.workingHours}
              </p>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <AppLink to="/" className="hover:text-[#F4A900] transition-colors">
                  Home
                </AppLink>
              </li>
              <li>
                <AppLink to="/about" className="hover:text-[#F4A900] transition-colors">
                  About Us
                </AppLink>
              </li>
              <li>
                <AppLink to="/industries-served" className="hover:text-[#F4A900] transition-colors">
                  Industries Served
                </AppLink>
              </li>
              <li>
                <AppLink to="/projects-and-gallery" className="hover:text-[#F4A900] transition-colors">
                  Projects &amp; Gallery
                </AppLink>
              </li>
              <li>
                <AppLink to="/resources" className="hover:text-[#F4A900] transition-colors">
                  Resources &amp; FAQs
                </AppLink>
              </li>
              <li>
                <AppLink to="/contact" className="hover:text-[#F4A900] transition-colors">
                  Contact Us
                </AppLink>
              </li>
              <li>
                <AppLink to="/privacy-policy" className="hover:text-[#F4A900] transition-colors">
                  Privacy Policy
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Products & Services Column */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Products &amp; Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <AppLink to="/services" className="hover:text-[#F4A900] transition-colors">
                  All Products &amp; Services
                </AppLink>
              </li>
              <li>
                <AppLink to="/bitumen-supply" className="hover:text-[#F4A900] transition-colors">
                  Bitumen Supply (AC 20, AC 10, Emulsion)
                </AppLink>
              </li>
              <li>
                <AppLink to="/oil-supply-and-haulage" className="hover:text-[#F4A900] transition-colors">
                  Oil Supply and Haulage
                </AppLink>
              </li>
              <li>
                <AppLink to="/construction" className="hover:text-[#F4A900] transition-colors">
                  Construction Services
                </AppLink>
              </li>
              <li>
                <AppLink to="/general-supplies" className="hover:text-[#F4A900] transition-colors">
                  General Supplies &amp; Business Services
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Quotation Action Column */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Procurement &amp; Enquiries
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Prepare a structured bitumen, oil supply, haulage, or construction quotation request for project review.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <AppLink
                to="/quotation"
                className="inline-flex items-center justify-center bg-[#F4A900] px-5 py-2.5 text-sm font-bold text-[#081C2C] transition-colors hover:bg-white"
              >
                Request a Quotation
              </AppLink>
              <a
                href={COMPANY_CONFIG.businessReferenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors"
              >
                Public Business Directory Reference
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Notice & Attribution */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-xs leading-relaxed text-slate-400">
            {COMPANY_CONFIG.demoNotice} Illustrative photographs represent Ghanaian infrastructure and industrial environments and are not presented as actual company equipment, personnel, or completed projects.
          </p>
          <div className="mt-4 flex flex-col items-start justify-between gap-3 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p className="tabular-nums">
              &copy; {currentYear} {COMPANY_CONFIG.companyName}. All rights reserved.
            </p>
            <p>
              Designed and Developed by{' '}
              <a
                href={COMPANY_CONFIG.developer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white underline decoration-[#F4A900]/60 underline-offset-4 hover:text-[#F4A900]"
              >
                {COMPANY_CONFIG.developer.name}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
