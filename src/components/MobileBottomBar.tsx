import { FileText, MessageSquare, Phone } from 'lucide-react';
import { COMPANY_CONFIG, getWhatsAppInquiryUrl } from '@/src/config/company';
import { AppLink } from '@/src/context/RouterContext';

export function MobileBottomBar() {
  return (
    <div
      role="region"
      aria-label="Mobile Quick Actions"
      className="fixed inset-x-0 bottom-0 z-40 grid h-12 grid-cols-3 border-t border-slate-200 bg-[#081C2C] text-white md:hidden"
    >
      <a
        href={COMPANY_CONFIG.primaryTelephoneHref}
        className="flex items-center justify-center gap-1.5 border-r border-white/10 text-xs font-semibold whitespace-nowrap transition-colors hover:bg-white/10"
      >
        <Phone className="h-3.5 w-3.5 text-[#F4A900]" aria-hidden="true" />
        <span>Call</span>
      </a>

      <a
        href={getWhatsAppInquiryUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 border-r border-white/10 text-xs font-semibold whitespace-nowrap transition-colors hover:bg-white/10"
      >
        <MessageSquare className="h-3.5 w-3.5 text-[#F4A900]" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <AppLink
        to="/quotation"
        className="flex items-center justify-center gap-1.5 bg-[#F4A900] text-xs font-bold text-[#081C2C] whitespace-nowrap transition-colors hover:bg-amber-400"
      >
        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Request Quote</span>
      </AppLink>
    </div>
  );
}
