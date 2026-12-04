import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { AgeropLogo } from '@/src/components/AgeropLogo';
import { COMPANY_CONFIG } from '@/src/config/company';
import { AppLink, useRouter } from '@/src/context/RouterContext';

const SERVICE_LINKS = [
  { label: 'Products & Services Overview', to: '/services' },
  { label: 'Bitumen Supply', to: '/bitumen-supply' },
  { label: 'Oil Supply & Haulage', to: '/oil-supply-and-haulage' },
  { label: 'Construction Services', to: '/construction' },
  { label: 'General Supplies', to: '/general-supplies' },
  { label: 'Industries Served', to: '/industries-served' },
];

export function Navbar() {
  const { pathname } = useRouter();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isServiceRoute = [
    '/services',
    '/bitumen-supply',
    '/oil-supply-and-haulage',
    '/construction',
    '/general-supplies',
    '/industries-served',
  ].includes(pathname);

  const navLinkClass = (active: boolean) =>
    `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4A900] ${
      active
        ? 'text-[#081C2C] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#F4A900]'
        : 'text-[#1F2937] hover:text-[#081C2C]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-16 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <AppLink
          to="/"
          aria-label="Agerop Ghana Limited Home"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4A900]"
        >
          <AgeropLogo variant="dark" />
        </AppLink>

        {/* Zone 2: Concise single-line desktop navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          <AppLink to="/about" className={navLinkClass(pathname === '/about')}>
            About
          </AppLink>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4A900] ${
                isServiceRoute ? 'text-[#081C2C]' : 'text-[#1F2937] hover:text-[#081C2C]'
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 text-[#64748B] transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-2 w-64 border border-slate-200 bg-white py-2 shadow-lg"
              >
                {SERVICE_LINKS.map((item) => (
                  <AppLink
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      pathname === item.to
                        ? 'bg-[#F4F5F7] font-semibold text-[#081C2C]'
                        : 'text-[#1F2937] hover:bg-[#F4F5F7] hover:text-[#081C2C]'
                    }`}
                  >
                    {item.label}
                  </AppLink>
                ))}
              </div>
            )}
          </div>

          <AppLink
            to="/projects-and-gallery"
            className={navLinkClass(pathname === '/projects-and-gallery')}
          >
            Projects
          </AppLink>
          <AppLink to="/resources" className={navLinkClass(pathname === '/resources')}>
            Resources
          </AppLink>
          <AppLink to="/contact" className={navLinkClass(pathname === '/contact')}>
            Contact
          </AppLink>
        </nav>

        {/* Zone 3: Single Primary Action (Desktop) + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <AppLink
            to="/quotation"
            className="hidden items-center justify-center bg-[#081C2C] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F4A900] hover:text-[#081C2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A900] sm:inline-flex"
          >
            Request Quotation
          </AppLink>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-slate-200 text-[#081C2C] transition-colors hover:bg-[#F4F5F7] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl divide-y divide-slate-100 px-4 py-3">
            <div className="space-y-1 pb-3">
              <AppLink
                to="/"
                className="block py-2 text-sm font-semibold text-[#081C2C] hover:text-[#F4A900]"
              >
                Home
              </AppLink>
              <AppLink
                to="/about"
                className="block py-2 text-sm font-medium text-[#1F2937] hover:text-[#081C2C]"
              >
                About Us
              </AppLink>
              <AppLink
                to="/projects-and-gallery"
                className="block py-2 text-sm font-medium text-[#1F2937] hover:text-[#081C2C]"
              >
                Projects &amp; Gallery
              </AppLink>
              <AppLink
                to="/resources"
                className="block py-2 text-sm font-medium text-[#1F2937] hover:text-[#081C2C]"
              >
                Resources &amp; FAQs
              </AppLink>
              <AppLink
                to="/contact"
                className="block py-2 text-sm font-medium text-[#1F2937] hover:text-[#081C2C]"
              >
                Contact Us
              </AppLink>
            </div>

            <div className="space-y-1 py-3">
              <p className="pb-1 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Products &amp; Services
              </p>
              {SERVICE_LINKS.map((item) => (
                <AppLink
                  key={item.to}
                  to={item.to}
                  className="block py-2 text-sm font-medium text-[#1F2937] hover:text-[#081C2C]"
                >
                  {item.label}
                </AppLink>
              ))}
            </div>

            <div className="flex flex-col gap-3 pt-3">
              <AppLink
                to="/quotation"
                className="inline-flex min-h-[44px] items-center justify-center bg-[#F4A900] px-4 py-2.5 text-sm font-bold text-[#081C2C]"
              >
                Request a Quotation
              </AppLink>
              <a
                href={COMPANY_CONFIG.primaryTelephoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-slate-200 px-4 py-2 text-sm font-medium text-[#081C2C]"
              >
                <Phone className="h-4 w-4 text-[#F4A900]" aria-hidden="true" />
                {COMPANY_CONFIG.primaryTelephone}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
