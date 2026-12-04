import React, { useState } from 'react';
import { AlertCircle, Check, Clock, Copy, ExternalLink, MapPin, MessageSquare, Phone } from 'lucide-react';
import { PageHeader } from '@/src/components/PageHeader';
import { COMPANY_CONFIG } from '@/src/config/company';
import { AppLink } from '@/src/context/RouterContext';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [previewText, setPreviewText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [waConfirmed, setWaConfirmed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = 'Please enter your name.';
    const cleanPhone = phone.replace(/[\s()-]/g, '');
    if (cleanPhone.length < 7 || !/^[+]?\d{7,16}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid telephone number.';
    }
    if (!subject.trim()) nextErrors.subject = 'Please enter an enquiry subject.';
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const summary = [
      'AGEROP GHANA LIMITED — GENERAL CONTACT ENQUIRY',
      `From: ${name.trim()}`,
      `Telephone: ${phone.trim()}`,
      `Subject: ${subject.trim()}`,
      `Message: ${message.trim()}`,
    ].join('\n');
    setPreviewText(summary);
  };

  const handleCopy = async () => {
    if (!previewText) return;
    try {
      await navigator.clipboard.writeText(previewText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <PageHeader
        kicker="Corporate Communication"
        title="Contact Us"
        subtitle="Connect with Agerop Ghana Limited in Adenta, Accra, Ghana by telephone, postal address, structured enquiry, or area map search."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <section className="bg-[#F4F5F7] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Direct Details & Area Map */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-slate-200 bg-white p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F4A900]">
                  Listed Directory Information
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-[#081C2C]">
                  {COMPANY_CONFIG.companyName}
                </h2>
                <p className="mt-1 text-xs text-[#64748B]">
                  Details below are sourced from public directory listings and remain subject to owner confirmation.
                </p>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F4A900]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">Area &amp; Postal Address</dt>
                      <dd className="mt-0.5 font-semibold text-[#081C2C]">
                        {COMPANY_CONFIG.location}
                      </dd>
                      <dd className="text-[#1F2937]">{COMPANY_CONFIG.postalAddress}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F4A900]" aria-hidden="true" />
                    <div className="space-y-2">
                      <dt className="text-xs font-medium text-[#64748B]">Telephone Lines</dt>
                      <dd className="flex flex-col gap-2">
                        <a
                          href={COMPANY_CONFIG.primaryTelephoneHref}
                          className="inline-flex min-h-[40px] items-center gap-2 border border-slate-200 bg-[#F4F5F7] px-3.5 py-2 font-semibold text-[#081C2C] tabular-nums hover:border-[#081C2C]"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#F4A900]" aria-hidden="true" />
                          Primary: {COMPANY_CONFIG.primaryTelephone}
                        </a>
                        <a
                          href={COMPANY_CONFIG.secondaryTelephoneHref}
                          className="inline-flex min-h-[40px] items-center gap-2 border border-slate-200 bg-[#F4F5F7] px-3.5 py-2 font-semibold text-[#081C2C] tabular-nums hover:border-[#081C2C]"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#F4A900]" aria-hidden="true" />
                          Secondary: {COMPANY_CONFIG.secondaryTelephone}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#F4A900]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">Working Hours</dt>
                      <dd className="mt-0.5 font-semibold text-[#081C2C]">
                        {COMPANY_CONFIG.workingHours}
                      </dd>
                    </div>
                  </div>
                </dl>

                {/* Configurable Provisional WhatsApp Button */}
                <div className="mt-6 border-t border-slate-200 pt-5">
                  <p className="text-xs leading-relaxed text-[#64748B]">
                    {COMPANY_CONFIG.whatsapp.confirmationNotice}
                  </p>
                  <label className="mt-3 flex items-start gap-2 text-xs text-[#1F2937]">
                    <input
                      type="checkbox"
                      checked={waConfirmed}
                      onChange={(e) => setWaConfirmed(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#081C2C]"
                    />
                    <span>Confirm provisional WhatsApp routing before opening</span>
                  </label>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {waConfirmed ? (
                      <a
                        href={COMPANY_CONFIG.whatsapp.provisionalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 bg-[#081C2C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#F4A900] hover:text-[#081C2C]"
                      >
                        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                        Open Provisional WhatsApp
                      </a>
                    ) : (
                      <span className="inline-flex min-h-[42px] cursor-not-allowed items-center gap-2 border border-slate-200 bg-[#F4F5F7] px-4 py-2 text-xs font-medium text-[#64748B]">
                        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                        WhatsApp (Confirm above)
                      </span>
                    )}
                    <AppLink
                      to="/quotation"
                      className="inline-flex min-h-[42px] items-center bg-[#F4A900] px-4 py-2 text-xs font-bold text-[#081C2C] hover:bg-[#081C2C] hover:text-white"
                    >
                      Request a Quotation
                    </AppLink>
                  </div>
                </div>
              </div>

              {/* Adenta Area Search Card */}
              <div className="border border-slate-200 bg-white p-6">
                <h3 className="font-heading text-lg font-bold text-[#081C2C]">
                  Adenta, Accra Area Map Search
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  General area search for Adenta, Accra, Ghana. Exact physical street premises are not displayed until confirmed by management.
                </p>
                <div className="mt-4 overflow-hidden border border-slate-200 bg-[#F4F5F7]">
                  <iframe
                    title="Google Maps Area Search for Adenta, Accra, Ghana"
                    src="https://maps.google.com/maps?q=Adenta,+Accra,+Ghana&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    className="h-56 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <a
                  href={COMPANY_CONFIG.googleMapsAreaSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#081C2C] underline decoration-[#F4A900] underline-offset-4 hover:text-[#64748B]"
                >
                  Open Adenta Area Search in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Contact Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="border border-slate-200 bg-white p-7 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F4A900]">
                  Direct Enquiry Preview
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-[#081C2C]">
                  Send a General Enquiry
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  For detailed bitumen, haulage, or construction specifications, use our dedicated{' '}
                  <AppLink to="/quotation" className="font-semibold text-[#081C2C] underline">
                    Request a Quotation
                  </AppLink>{' '}
                  workflow.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-[#081C2C]">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className={`mt-1.5 block w-full border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A900] ${
                          errors.name ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-medium text-[#081C2C]">
                        Telephone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+233 24 000 0000"
                        className={`mt-1.5 block w-full border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A900] ${
                          errors.phone ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-sm font-medium text-[#081C2C]">
                      Subject *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. Bitumen supply inquiry / Appointment request"
                      className={`mt-1.5 block w-full border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A900] ${
                        errors.subject ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-[#081C2C]">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your enquiry details, preferred callback time, or project corridor..."
                      className={`mt-1.5 block w-full border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A900] ${
                        errors.message ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center bg-[#F4A900] px-6 py-2.5 text-sm font-bold text-[#081C2C] transition-colors hover:bg-[#081C2C] hover:text-white"
                  >
                    Generate Enquiry Preview
                  </button>
                </form>

                {previewText && (
                  <div className="mt-8 border border-slate-200 bg-[#F4F5F7] p-5">
                    <p className="text-xs font-semibold text-[#081C2C]">
                      Demonstration Preview Ready (Not Automatically Transmitted)
                    </p>
                    <pre className="mt-3 overflow-x-auto bg-[#081C2C] p-4 font-mono text-xs text-slate-100">
                      {previewText}
                    </pre>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex min-h-[40px] items-center gap-2 bg-[#081C2C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#F4A900] hover:text-[#081C2C]"
                      >
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied ? 'Copied' : 'Copy Message'}
                      </button>
                      <a
                        href={COMPANY_CONFIG.primaryTelephoneHref}
                        className="inline-flex min-h-[40px] items-center gap-2 border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#081C2C]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#F4A900]" />
                        Call {COMPANY_CONFIG.primaryTelephone}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
