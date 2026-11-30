import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  MessageSquare,
  Phone,
  ArrowUpRight,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CONTACT_PHONE,
  DEVELOPED_BY,
  WHATSAPP_NUMBER,
} from '../data/classyariData';

interface ContactSectionProps {
  preselectedService?: string;
}

interface EnquiryFormState {
  name: string;
  institutionName: string;
  mobile: string;
  email: string;
  cityState: string;
  institutionType: string;
  interestedService: string;
  studentStrength: string;
  message: string;
}

type FormErrors = Partial<Record<keyof EnquiryFormState, string>>;

const INSTITUTION_TYPES = [
  'School',
  'College',
  'University',
  'Coaching Institute',
  'Individual Educator',
];

const SERVICE_OPTIONS = [
  'School Management Software — Basic Plan (₹5,000 Setup + ₹8/student/month)',
  'School Management Software + LMS & Parent Login (₹5,000 Setup + ₹10/student/month)',
  'School Application (₹2,000/month)',
  'School Website (₹7,000 One-Time)',
  'Smart Classroom / Interactive Digital Board',
  'Professional Teaching Studio Setup',
  'Complete Campus Consultation',
];

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [formData, setFormData] = useState<EnquiryFormState>({
    name: '',
    institutionName: '',
    mobile: '',
    email: '',
    cityState: '',
    institutionType: 'School',
    interestedService: SERVICE_OPTIONS[0],
    studentStrength: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({
        ...prev,
        interestedService: preselectedService,
      }));
      setSubmittedMessage(null);
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!formData.institutionName.trim()) {
      nextErrors.institutionName = 'Please enter your school, college, or institute name.';
    }

    const digitsOnly = formData.mobile.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.cityState.trim()) {
      nextErrors.cityState = 'Please enter your City and State.';
    }

    if (!formData.studentStrength.trim()) {
      nextErrors.studentStrength = 'Please enter approximate student strength.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 8) {
      nextErrors.message = 'Please share a brief note about your requirements.';
    }

    return nextErrors;
  };

  const formatWhatsAppSummary = (data: EnquiryFormState): string => {
    return [
      `Hello CLASSYARI Team,`,
      ``,
      `New Institutional Enquiry:`,
      `• Name: ${data.name.trim()}`,
      `• Institution: ${data.institutionName.trim()} (${data.institutionType})`,
      `• Mobile: ${data.mobile.trim()}`,
      `• Email: ${data.email.trim()}`,
      `• City & State: ${data.cityState.trim()}`,
      `• Interested Service: ${data.interestedService}`,
      `• Student Strength: ${data.studentStrength.trim()}`,
      `• Message: ${data.message.trim()}`,
    ].join('\n');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const formatted = formatWhatsAppSummary(formData);
    setSubmittedMessage(formatted);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleFieldChange = (field: keyof EnquiryFormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="contact" className="bg-white border-b border-slate-200 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Corporate Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#0F766E] mb-3">
                Contact Us
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B2421] tracking-tight text-balance mb-4">
                Let&apos;s Build Something Smarter Together.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Speak directly with our solutions team for School Management Software demos,
                Interactive Smart Board quotations, or Teaching Studio planning.
              </p>
            </div>

            <div className="bg-[#0B2421] text-white rounded-xl p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#6EE7B7] uppercase tracking-wider">
                  Direct Institutional Desk
                </p>
                <p className="font-display font-bold text-xl mt-1 text-white">
                  CLASSYARI
                </p>
                <p className="text-xs text-slate-300 mt-1">Developed By: {DEVELOPED_BY}</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-teal-900/60">
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="flex items-center gap-3.5 text-sm text-white hover:text-[#6EE7B7] transition-colors"
                >
                  <span className="w-10 h-10 rounded-lg bg-[#133632] border border-teal-900/60 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#6EE7B7]" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-400">Mobile Number</p>
                    <p className="font-mono font-semibold text-base tabular-nums">
                      {CONTACT_PHONE}
                    </p>
                  </div>
                </a>

                <a
                  href={buildWhatsAppUrl(
                    'Hello CLASSYARI, I would like a free consultation for our educational institution.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 text-sm text-white hover:text-[#6EE7B7] transition-colors"
                >
                  <span className="w-10 h-10 rounded-lg bg-[#133632] border border-teal-900/60 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-4 h-4 text-[#6EE7B7]" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-400">WhatsApp Consultation</p>
                    <p className="font-mono font-semibold text-base tabular-nums">
                      +{WHATSAPP_NUMBER}
                    </p>
                  </div>
                </a>
              </div>

              <div className="pt-4 border-t border-teal-900/60">
                <p className="text-xs text-slate-300 leading-relaxed">
                  Enquiries submitted through the adjacent form are formatted directly for instant
                  WhatsApp submission with our consultation team—no data is lost or queued in
                  unmonitored inboxes.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Validated WhatsApp Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F4FBF8] border border-slate-200 rounded-xl p-6 sm:p-8">
              {submittedMessage ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3 pb-4 border-b border-slate-200">
                    <CheckCircle2 className="w-6 h-6 text-[#0F766E] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display font-bold text-xl text-[#0B2421]">
                        Enquiry Ready for WhatsApp Submission
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Your enquiry details have been validated and formatted. Click below to
                        send this message directly to CLASSYARI on WhatsApp (+{WHATSAPP_NUMBER}).
                      </p>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <pre className="text-xs sm:text-sm font-sans text-slate-700 whitespace-pre-wrap leading-relaxed">
                      {submittedMessage}
                    </pre>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(submittedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors min-h-[44px]"
                    >
                      Send Enquiry on WhatsApp
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#0B2421] bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors min-h-[44px]"
                    >
                      <Copy className="w-4 h-4" />
                      {copied ? 'Copied Message' : 'Copy Details'}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedMessage(null)}
                      className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-slate-600 hover:text-[#0B2421] min-h-[44px]"
                    >
                      Edit Form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="pb-3 border-b border-slate-200">
                    <h3 className="font-display font-semibold text-lg text-[#0B2421]">
                      Request a Free Consultation or Quotation
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Complete the institutional details below to generate a structured WhatsApp
                      enquiry.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-semibold text-[#0B2421] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder="e.g., Rajesh Kumar"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0B2421] focus:outline-none focus:ring-2 focus:ring-[#0F766E] ${
                          errors.name ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Institution Name */}
                    <div>
                      <label
                        htmlFor="enquiry-institution"
                        className="block text-xs font-semibold text-[#0B2421] mb-1.5"
                      >
                        Institution Name *
                      </label>
                      <input
                        id="enquiry-institution"
                        type="text"
                        value={formData.institutionName}
                        onChange={(e) => handleFieldChange('institutionName', e.target.value)}
                        placeholder="e.g., Vidya Mandir Public School"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0B2421] focus:outline-none focus:ring-2 focus:ring-[#0F766E] ${
                          errors.institutionName ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.institutionName && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.institutionName}</span>
                        </p>
                      )}
                    </div>

                    {/* Mobile Number */}
                    <div>
                      <label
                        htmlFor="enquiry-mobile"
                        className="block text-xs font-semibold text-[#0B2421] mb-1.5"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="enquiry-mobile"
                        type="tel"
                        value={formData.mobile}
                        onChange={(e) => handleFieldChange('mobile', e.target.value)}
                        placeholder="10-digit mobile number"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0B2421] font-mono focus:outline-none focus:ring-2 focus:ring-[#0F766E] ${
                          errors.mobile ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.mobile && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.mobile}</span>
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-semibold text-[#0B2421] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="principal@institution.edu.in"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0B2421] focus:outline-none focus:ring-2 focus:ring-[#0F766E] ${
                          errors.email ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* City & State */}
                    <div>
                      <label
                        htmlFor="enquiry-city"
                        className="block text-xs font-semibold text-[#0B2421] mb-1.5"
                      >
                        City &amp; State *
                      </label>
                      <input
                        id="enquiry-city"
                        type="text"
                        value={formData.cityState}
                        onChange={(e) => handleFieldChange('cityState', e.target.value)}
                        placeholder="e.g., Jaipur, Rajasthan"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0B2421] focus:outline-none focus:ring-2 focus:ring-[#0F766E] ${
                          errors.cityState ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.cityState && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.cityState}</span>
                        </p>
                      )}
                    </div>

                    {/* Institution Type */}
                    <div>
                      <label
                        htmlFor="enquiry-type"
                        className="block text-xs font-semibold text-[#0B2421] mb-1.5"
                      >
                        Institution Type *
                      </label>
                      <select
                        id="enquiry-type"
                        value={formData.institutionType}
                        onChange={(e) => handleFieldChange('institutionType', e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0B2421] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                      >
                        {INSTITUTION_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Interested Service */}
                    <div>
                      <label
                        htmlFor="enquiry-service"
                        className="block text-xs font-semibold text-[#0B2421] mb-1.5"
                      >
                        Interested Service *
                      </label>
                      <select
                        id="enquiry-service"
                        value={formData.interestedService}
                        onChange={(e) => handleFieldChange('interestedService', e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0B2421] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                      >
                        {SERVICE_OPTIONS.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Student Strength */}
                    <div>
                      <label
                        htmlFor="enquiry-strength"
                        className="block text-xs font-semibold text-[#0B2421] mb-1.5"
                      >
                        Student Strength *
                      </label>
                      <input
                        id="enquiry-strength"
                        type="text"
                        value={formData.studentStrength}
                        onChange={(e) => handleFieldChange('studentStrength', e.target.value)}
                        placeholder="e.g., 450 Students"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0B2421] focus:outline-none focus:ring-2 focus:ring-[#0F766E] ${
                          errors.studentStrength ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.studentStrength && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.studentStrength}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-semibold text-[#0B2421] mb-1.5"
                    >
                      Requirement Details / Message *
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder="Tell us about your classroom count, software requirements, or studio timeline..."
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0B2421] focus:outline-none focus:ring-2 focus:ring-[#0F766E] ${
                        errors.message ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                      Validates and prepares your enquiry for direct WhatsApp submission.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
                    >
                      Submit via WhatsApp
                      <MessageSquare className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
