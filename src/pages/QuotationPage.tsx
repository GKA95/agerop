import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, Check, Copy, ExternalLink, Phone } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PageHeader } from '@/src/components/PageHeader';
import { COMPANY_CONFIG } from '@/src/config/company';
import { AppLink, useRouter } from '@/src/context/RouterContext';
import { BITUMEN_PRODUCTS, CONSTRUCTION_ENQUIRY_CATEGORIES } from '@/src/data/catalog';

type ServiceCategory =
  | 'bitumen'
  | 'oil'
  | 'haulage'
  | 'construction'
  | 'general'
  | 'other';

const SERVICE_OPTIONS: { id: ServiceCategory; label: string; description: string }[] = [
  {
    id: 'bitumen',
    label: 'Bitumen Supply',
    description: 'Enquiries for Bitumen AC 20, Bitumen AC 10, or Bitumen Emulsion.',
  },
  {
    id: 'oil',
    label: 'Oil Supply',
    description: 'Corporate oil supply enquiries and delivery schedule discussions.',
  },
  {
    id: 'haulage',
    label: 'Haulage Services',
    description: 'Bulk industrial transport and corridor freight coordination.',
  },
  {
    id: 'construction',
    label: 'Construction Services',
    description: 'Road, civil, commercial, or site preparation project enquiries.',
  },
  {
    id: 'general',
    label: 'General Supplies',
    description: 'Industrial materials, packaged supplies, and corporate procurement.',
  },
  {
    id: 'other',
    label: 'Other Business Enquiries',
    description: 'General corporate or partnership discussions with management.',
  },
];

interface FormState {
  service: ServiceCategory;
  // Bitumen fields
  bitumenProduct: string;
  bitumenQuantity: string;
  bitumenUnit: string;
  bitumenDeliveryLocation: string;
  bitumenPreferredDate: string;
  bitumenSpecs: string;
  // Construction fields
  constructionProjectType: string;
  constructionLocation: string;
  constructionDescription: string;
  constructionBudget: string;
  constructionStartDate: string;
  // Oil / Haulage / General / Other fields
  generalScopeTitle: string;
  generalDeliveryLocation: string;
  generalPreferredDate: string;
  generalDetails: string;
  // Contact fields
  fullName: string;
  companyName: string;
  telephone: string;
  email: string;
  additionalRequirements: string;
  consent: boolean;
}

const INITIAL_STATE: FormState = {
  service: 'bitumen',
  bitumenProduct: 'Bitumen AC 20',
  bitumenQuantity: '',
  bitumenUnit: 'Metric Tonnes',
  bitumenDeliveryLocation: '',
  bitumenPreferredDate: '',
  bitumenSpecs: '',
  constructionProjectType: 'Road Construction',
  constructionLocation: '',
  constructionDescription: '',
  constructionBudget: '',
  constructionStartDate: '',
  generalScopeTitle: '',
  generalDeliveryLocation: '',
  generalPreferredDate: '',
  generalDetails: '',
  fullName: '',
  companyName: '',
  telephone: '',
  email: '',
  additionalRequirements: '',
  consent: false,
};

export function QuotationPage() {
  const { search } = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [confirmWhatsApp, setConfirmWhatsApp] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const serviceParam = params.get('service') as ServiceCategory | null;
    const productParam = params.get('product');
    const projectTypeParam = params.get('projectType');

    if (serviceParam && SERVICE_OPTIONS.some((s) => s.id === serviceParam)) {
      setForm((prev) => ({
        ...prev,
        service: serviceParam,
        bitumenProduct: productParam || prev.bitumenProduct,
        constructionProjectType: projectTypeParam || prev.constructionProjectType,
      }));
      setStep(2);
    }
  }, [search]);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  };

  const validateStep2 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (form.service === 'bitumen') {
      if (!form.bitumenProduct.trim()) nextErrors.bitumenProduct = 'Please select a bitumen product.';
      if (!form.bitumenQuantity.trim() || Number(form.bitumenQuantity) <= 0) {
        nextErrors.bitumenQuantity = 'Enter a valid required quantity.';
      }
      if (!form.bitumenDeliveryLocation.trim()) {
        nextErrors.bitumenDeliveryLocation = 'Enter the delivery location in Ghana.';
      }
      if (!form.bitumenPreferredDate.trim()) {
        nextErrors.bitumenPreferredDate = 'Select a preferred delivery date.';
      }
    } else if (form.service === 'construction') {
      if (!form.constructionProjectType.trim()) {
        nextErrors.constructionProjectType = 'Select a project category.';
      }
      if (!form.constructionLocation.trim()) {
        nextErrors.constructionLocation = 'Enter the project site location.';
      }
      if (form.constructionDescription.trim().length < 10) {
        nextErrors.constructionDescription = 'Provide a brief project description (at least 10 characters).';
      }
      if (!form.constructionStartDate.trim()) {
        nextErrors.constructionStartDate = 'Select a preferred start date.';
      }
    } else {
      if (!form.generalScopeTitle.trim()) {
        nextErrors.generalScopeTitle = 'Provide a short subject or material requirement.';
      }
      if (!form.generalDeliveryLocation.trim()) {
        nextErrors.generalDeliveryLocation = 'Enter the delivery or service location.';
      }
      if (form.generalDetails.trim().length < 10) {
        nextErrors.generalDetails = 'Please describe your enquiry requirements (at least 10 characters).';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStep3 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.telephone.replace(/[\s()-]/g, '');
    if (cleanPhone.length < 7 || !/^[+]?\d{7,16}$/.test(cleanPhone)) {
      nextErrors.telephone = 'Enter a valid telephone number (e.g. +233 24 000 0000).';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address or leave this field blank.';
    }
    if (!form.consent) {
      nextErrors.consent = 'Please confirm consent to be contacted regarding this enquiry.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const serviceLabel = SERVICE_OPTIONS.find((s) => s.id === form.service)?.label ?? 'Enquiry';

  const formattedEnquiryText = useMemo(() => {
    const lines: string[] = [
      'AGEROP GHANA LIMITED — SUPPLY & PROJECT ENQUIRY SUMMARY',
      `Service Category: ${serviceLabel}`,
      '--------------------------------------------------',
    ];

    if (form.service === 'bitumen') {
      lines.push(`Product Type: ${form.bitumenProduct}`);
      lines.push(`Required Quantity: ${form.bitumenQuantity} ${form.bitumenUnit}`);
      lines.push(`Delivery Location: ${form.bitumenDeliveryLocation}`);
      lines.push(`Preferred Delivery Date: ${form.bitumenPreferredDate}`);
      if (form.bitumenSpecs.trim()) {
        lines.push(`Additional Specifications: ${form.bitumenSpecs.trim()}`);
      }
    } else if (form.service === 'construction') {
      lines.push(`Project Type: ${form.constructionProjectType}`);
      lines.push(`Project Location: ${form.constructionLocation}`);
      lines.push(`Preferred Start Date: ${form.constructionStartDate}`);
      if (form.constructionBudget.trim()) {
        lines.push(`Estimated Budget (Optional): ${form.constructionBudget.trim()}`);
      }
      lines.push(`Project Description: ${form.constructionDescription.trim()}`);
    } else {
      lines.push(`Enquiry Subject: ${form.generalScopeTitle.trim()}`);
      lines.push(`Delivery / Service Location: ${form.generalDeliveryLocation.trim()}`);
      if (form.generalPreferredDate.trim()) {
        lines.push(`Preferred Date / Schedule: ${form.generalPreferredDate.trim()}`);
      }
      lines.push(`Requirements Summary: ${form.generalDetails.trim()}`);
    }

    lines.push('--------------------------------------------------');
    lines.push(`Contact Name: ${form.fullName.trim()}`);
    if (form.companyName.trim()) lines.push(`Company: ${form.companyName.trim()}`);
    lines.push(`Telephone: ${form.telephone.trim()}`);
    if (form.email.trim()) lines.push(`Email: ${form.email.trim()}`);
    if (form.additionalRequirements.trim()) {
      lines.push(`Additional Requirements: ${form.additionalRequirements.trim()}`);
    }
    lines.push(`Contact Consent Confirmed: ${form.consent ? 'Yes' : 'No'}`);
    return lines.join('\n');
  }, [form, serviceLabel]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedEnquiryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = `${COMPANY_CONFIG.whatsapp.provisionalUrl}?text=${encodeURIComponent(
    formattedEnquiryText
  )}`;

  const inputClass = (field: string) =>
    `mt-1.5 block w-full border px-3.5 py-2.5 text-sm text-[#1F2937] bg-white focus:outline-none focus:ring-2 focus:ring-[#F4A900] ${
      errors[field] ? 'border-red-600' : 'border-slate-300'
    }`;

  return (
    <div>
      <PageHeader
        kicker="Interactive Supply & Project Intake"
        title="Request a Quotation"
        subtitle="Build a structured bitumen supply, oil supply, haulage, construction, or general procurement enquiry. Pricing and availability are confirmed directly by management upon review."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Request a Quotation' }]}
      />

      <section className="bg-[#F4F5F7] py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Step Progress Bar */}
          <nav aria-label="Quotation steps" className="mb-8 grid grid-cols-4 border border-slate-200 bg-white">
            {[
              { num: 1, label: 'Category' },
              { num: 2, label: 'Requirements' },
              { num: 3, label: 'Contact' },
              { num: 4, label: 'Summary' },
            ].map((item) => {
              const active = step === item.num;
              const completed = step > item.num;
              return (
                <div
                  key={item.num}
                  className={`border-b-2 px-3 py-3 text-center sm:px-4 ${
                    active
                      ? 'border-b-[#F4A900] bg-[#081C2C] text-white'
                      : completed
                        ? 'border-b-[#081C2C] bg-white text-[#081C2C]'
                        : 'border-b-transparent bg-white text-[#64748B]'
                  }`}
                >
                  <p className="font-mono text-xs tabular-nums">0{item.num}</p>
                  <p className="mt-0.5 font-heading text-xs font-bold uppercase tracking-wider sm:text-sm">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </nav>

          {/* Main Wizard Card */}
          <motion.div
            key={step}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="border border-slate-200 bg-white p-6 sm:p-10"
          >
            {/* STEP 1: Select Category */}
            {step === 1 && (
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#081C2C]">
                  1. Select Service or Supply Category
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  Choose the category that best matches your supply or construction requirement.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {SERVICE_OPTIONS.map((option) => {
                    const selected = form.service === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => updateField('service', option.id)}
                        className={`flex flex-col items-start border p-5 text-left transition-colors ${
                          selected
                            ? 'border-[#081C2C] bg-[#081C2C] text-white'
                            : 'border-slate-200 bg-[#F4F5F7] text-[#1F2937] hover:border-[#081C2C]'
                        }`}
                      >
                        <span className="font-heading text-lg font-bold">
                          {option.label}
                        </span>
                        <span
                          className={`mt-1.5 text-xs leading-relaxed ${
                            selected ? 'text-slate-300' : 'text-[#64748B]'
                          }`}
                        >
                          {option.description}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 flex justify-end border-t border-slate-200 pt-6">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#F4A900] px-6 py-2.5 text-sm font-bold text-[#081C2C] hover:bg-[#081C2C] hover:text-white"
                  >
                    Continue to Specifications
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Conditional Specifications */}
            {step === 2 && (
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#081C2C]">
                  2. {serviceLabel} Requirements
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  Provide delivery locations, volumes, or scope notes. No automated price estimates are generated on this demonstration.
                </p>

                {form.service === 'bitumen' && (
                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="bitumenProduct" className="block text-sm font-medium text-[#081C2C]">
                        Product Type *
                      </label>
                      <select
                        id="bitumenProduct"
                        value={form.bitumenProduct}
                        onChange={(e) => updateField('bitumenProduct', e.target.value)}
                        className={inputClass('bitumenProduct')}
                      >
                        {BITUMEN_PRODUCTS.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                        <option value="Multiple Bitumen Grades / Unspecified">
                          Multiple Bitumen Grades / To be discussed
                        </option>
                      </select>
                      {errors.bitumenProduct && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.bitumenProduct}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="bitumenQuantity" className="block text-sm font-medium text-[#081C2C]">
                        Required Quantity *
                      </label>
                      <input
                        id="bitumenQuantity"
                        type="number"
                        min="1"
                        step="any"
                        placeholder="e.g. 40"
                        value={form.bitumenQuantity}
                        onChange={(e) => updateField('bitumenQuantity', e.target.value)}
                        className={inputClass('bitumenQuantity')}
                      />
                      {errors.bitumenQuantity && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.bitumenQuantity}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="bitumenUnit" className="block text-sm font-medium text-[#081C2C]">
                        Quantity Unit *
                      </label>
                      <select
                        id="bitumenUnit"
                        value={form.bitumenUnit}
                        onChange={(e) => updateField('bitumenUnit', e.target.value)}
                        className={inputClass('bitumenUnit')}
                      >
                        <option value="Metric Tonnes">Metric Tonnes</option>
                        <option value="Drums">Steel Drums</option>
                        <option value="Litres">Litres</option>
                        <option value="To be discussed">To be discussed</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="bitumenDeliveryLocation" className="block text-sm font-medium text-[#081C2C]">
                        Delivery Location *
                      </label>
                      <input
                        id="bitumenDeliveryLocation"
                        type="text"
                        placeholder="e.g. Tema Industrial Area / Kumasi site"
                        value={form.bitumenDeliveryLocation}
                        onChange={(e) => updateField('bitumenDeliveryLocation', e.target.value)}
                        className={inputClass('bitumenDeliveryLocation')}
                      />
                      {errors.bitumenDeliveryLocation && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.bitumenDeliveryLocation}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="bitumenPreferredDate" className="block text-sm font-medium text-[#081C2C]">
                        Preferred Delivery Date *
                      </label>
                      <input
                        id="bitumenPreferredDate"
                        type="date"
                        value={form.bitumenPreferredDate}
                        onChange={(e) => updateField('bitumenPreferredDate', e.target.value)}
                        className={inputClass('bitumenPreferredDate')}
                      />
                      {errors.bitumenPreferredDate && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.bitumenPreferredDate}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="bitumenSpecs" className="block text-sm font-medium text-[#081C2C]">
                        Additional Specifications (Optional)
                      </label>
                      <textarea
                        id="bitumenSpecs"
                        rows={3}
                        placeholder="Packaging preference (bulk tanker or drums), site offloading conditions, or project engineer notes..."
                        value={form.bitumenSpecs}
                        onChange={(e) => updateField('bitumenSpecs', e.target.value)}
                        className={inputClass('bitumenSpecs')}
                      />
                    </div>
                  </div>
                )}

                {form.service === 'construction' && (
                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="constructionProjectType" className="block text-sm font-medium text-[#081C2C]">
                        Project Type *
                      </label>
                      <select
                        id="constructionProjectType"
                        value={form.constructionProjectType}
                        onChange={(e) => updateField('constructionProjectType', e.target.value)}
                        className={inputClass('constructionProjectType')}
                      >
                        {CONSTRUCTION_ENQUIRY_CATEGORIES.map((cat) => (
                          <option key={cat.id} value={cat.title}>
                            {cat.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="constructionLocation" className="block text-sm font-medium text-[#081C2C]">
                        Project Location *
                      </label>
                      <input
                        id="constructionLocation"
                        type="text"
                        placeholder="e.g. Adenta, Greater Accra"
                        value={form.constructionLocation}
                        onChange={(e) => updateField('constructionLocation', e.target.value)}
                        className={inputClass('constructionLocation')}
                      />
                      {errors.constructionLocation && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.constructionLocation}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="constructionStartDate" className="block text-sm font-medium text-[#081C2C]">
                        Preferred Start Date *
                      </label>
                      <input
                        id="constructionStartDate"
                        type="date"
                        value={form.constructionStartDate}
                        onChange={(e) => updateField('constructionStartDate', e.target.value)}
                        className={inputClass('constructionStartDate')}
                      />
                      {errors.constructionStartDate && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.constructionStartDate}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="constructionBudget" className="block text-sm font-medium text-[#081C2C]">
                        Estimated Budget (Optional)
                      </label>
                      <input
                        id="constructionBudget"
                        type="text"
                        placeholder="Optional indicative budget range (GHS or USD)"
                        value={form.constructionBudget}
                        onChange={(e) => updateField('constructionBudget', e.target.value)}
                        className={inputClass('constructionBudget')}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="constructionDescription" className="block text-sm font-medium text-[#081C2C]">
                        Project Description *
                      </label>
                      <textarea
                        id="constructionDescription"
                        rows={4}
                        placeholder="Describe scope, approximate road length or site area, and key timelines..."
                        value={form.constructionDescription}
                        onChange={(e) => updateField('constructionDescription', e.target.value)}
                        className={inputClass('constructionDescription')}
                      />
                      {errors.constructionDescription && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.constructionDescription}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {form.service !== 'bitumen' && form.service !== 'construction' && (
                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="generalScopeTitle" className="block text-sm font-medium text-[#081C2C]">
                        Subject / Supply Requirement *
                      </label>
                      <input
                        id="generalScopeTitle"
                        type="text"
                        placeholder="e.g. Bulk haulage corridor enquiry / Corporate supply list"
                        value={form.generalScopeTitle}
                        onChange={(e) => updateField('generalScopeTitle', e.target.value)}
                        className={inputClass('generalScopeTitle')}
                      />
                      {errors.generalScopeTitle && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.generalScopeTitle}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="generalDeliveryLocation" className="block text-sm font-medium text-[#081C2C]">
                        Delivery / Service Location *
                      </label>
                      <input
                        id="generalDeliveryLocation"
                        type="text"
                        placeholder="e.g. Accra, Takoradi, Kumasi"
                        value={form.generalDeliveryLocation}
                        onChange={(e) => updateField('generalDeliveryLocation', e.target.value)}
                        className={inputClass('generalDeliveryLocation')}
                      />
                      {errors.generalDeliveryLocation && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.generalDeliveryLocation}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="generalPreferredDate" className="block text-sm font-medium text-[#081C2C]">
                        Preferred Schedule Date (Optional)
                      </label>
                      <input
                        id="generalPreferredDate"
                        type="date"
                        value={form.generalPreferredDate}
                        onChange={(e) => updateField('generalPreferredDate', e.target.value)}
                        className={inputClass('generalPreferredDate')}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="generalDetails" className="block text-sm font-medium text-[#081C2C]">
                        Detailed Requirements *
                      </label>
                      <textarea
                        id="generalDetails"
                        rows={4}
                        placeholder="Describe quantities, cargo/supply items, frequency, or corporate procurement instructions..."
                        value={form.generalDetails}
                        onChange={(e) => updateField('generalDetails', e.target.value)}
                        className={inputClass('generalDetails')}
                      />
                      {errors.generalDetails && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.generalDetails}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-6">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#081C2C] hover:bg-[#F4F5F7]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (validateStep2()) setStep(3);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#F4A900] px-6 py-2.5 text-sm font-bold text-[#081C2C] hover:bg-[#081C2C] hover:text-white"
                  >
                    Continue to Contact Details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Contact Details & Consent */}
            {step === 3 && (
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#081C2C]">
                  3. Contact Details and Consent
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  Enter the details you would like included on your formatted enquiry summary.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-[#081C2C]">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="e.g. Kwame Mensah"
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      className={inputClass('fullName')}
                    />
                    {errors.fullName && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="companyName" className="block text-sm font-medium text-[#081C2C]">
                      Company Name (Optional)
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      placeholder="Organization or contractor name"
                      value={form.companyName}
                      onChange={(e) => updateField('companyName', e.target.value)}
                      className={inputClass('companyName')}
                    />
                  </div>

                  <div>
                    <label htmlFor="telephone" className="block text-sm font-medium text-[#081C2C]">
                      Telephone Number *
                    </label>
                    <input
                      id="telephone"
                      type="tel"
                      placeholder="+233 24 000 0000"
                      value={form.telephone}
                      onChange={(e) => updateField('telephone', e.target.value)}
                      className={inputClass('telephone')}
                    />
                    {errors.telephone && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.telephone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#081C2C]">
                      Email Address (Optional)
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="name@company.com"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className={inputClass('email')}
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="additionalRequirements" className="block text-sm font-medium text-[#081C2C]">
                      Additional Requirements (Optional)
                    </label>
                    <textarea
                      id="additionalRequirements"
                      rows={3}
                      placeholder="Preferred call-back hours or procurement reference number..."
                      value={form.additionalRequirements}
                      onChange={(e) => updateField('additionalRequirements', e.target.value)}
                      className={inputClass('additionalRequirements')}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="flex items-start gap-3 border border-slate-200 bg-[#F4F5F7] p-4 text-sm text-[#1F2937]">
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => updateField('consent', e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#081C2C]"
                      />
                      <span>
                        I consent to be contacted by {COMPANY_CONFIG.companyName} regarding this quotation request and understand that in demonstration mode, submitting this preview does not automatically transmit data until I choose an external contact method.
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.consent}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-6">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#081C2C] hover:bg-[#F4F5F7]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (validateStep3()) setStep(4);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#F4A900] px-6 py-2.5 text-sm font-bold text-[#081C2C] hover:bg-[#081C2C] hover:text-white"
                  >
                    Generate Enquiry Summary
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Enquiry Summary & Demo Actions */}
            {step === 4 && (
              <div>
                <div className="border border-slate-200 bg-[#F4F5F7] p-4 text-xs leading-relaxed text-[#1F2937]">
                  <strong className="font-semibold text-[#081C2C]">Demonstration Preview Mode:</strong>{' '}
                  This formatted enquiry has not been automatically delivered to {COMPANY_CONFIG.companyName}. Copy the text below for your records, call the office directly, or explicitly confirm continuation to the provisional WhatsApp number.
                </div>

                <h2 className="mt-6 font-heading text-2xl font-bold text-[#081C2C]">
                  4. Formatted Quotation Enquiry Summary
                </h2>

                <pre className="mt-4 overflow-x-auto border border-slate-200 bg-[#081C2C] p-5 font-mono text-xs leading-relaxed text-slate-100">
                  {formattedEnquiryText}
                </pre>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#081C2C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#F4A900] hover:text-[#081C2C]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Copied to Clipboard
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copy Formatted Enquiry
                      </>
                    )}
                  </button>

                  <a
                    href={COMPANY_CONFIG.primaryTelephoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#081C2C] hover:bg-[#F4F5F7]"
                  >
                    <Phone className="h-4 w-4 text-[#F4A900]" aria-hidden="true" />
                    Call {COMPANY_CONFIG.primaryTelephone}
                  </a>
                </div>

                {/* Provisional WhatsApp Routing Guard */}
                <div className="mt-8 border border-slate-200 bg-[#F4F5F7] p-5">
                  <h3 className="font-heading text-base font-bold text-[#081C2C]">
                    Provisional WhatsApp Continuation
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                    {COMPANY_CONFIG.whatsapp.confirmationNotice}
                  </p>
                  <label className="mt-3 flex items-start gap-2.5 text-xs text-[#1F2937]">
                    <input
                      type="checkbox"
                      checked={confirmWhatsApp}
                      onChange={(e) => setConfirmWhatsApp(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#081C2C]"
                    />
                    <span>
                      I acknowledge that {COMPANY_CONFIG.whatsapp.provisionalDisplayNumber} is provisional pending owner confirmation of WhatsApp availability.
                    </span>
                  </label>

                  <div className="mt-4">
                    {confirmWhatsApp ? (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 bg-[#F4A900] px-5 py-2.5 text-sm font-bold text-[#081C2C] hover:bg-[#081C2C] hover:text-white"
                      >
                        Continue to WhatsApp with Enquiry
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex min-h-[44px] cursor-not-allowed items-center gap-2 border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#64748B]">
                        Confirm acknowledgment above to open WhatsApp
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-6">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#081C2C] hover:bg-[#F4F5F7]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Edit Contact Details
                  </button>
                  <AppLink
                    to="/services"
                    className="inline-flex min-h-[44px] items-center px-4 py-2.5 text-sm font-semibold text-[#081C2C] underline decoration-[#F4A900] underline-offset-4"
                  >
                    Return to Services
                  </AppLink>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
