import { buildWhatsAppUrl, CONTACT_PHONE } from '../data/classyariData';

export function FloatingWhatsAppButton() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello CLASSYARI, I would like to enquire about your education and classroom technology solutions.'
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with CLASSYARI on WhatsApp (${CONTACT_PHONE})`}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center gap-2.5 h-11 w-11 sm:w-auto sm:h-12 sm:px-4 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white shadow-md border border-[#14532D]/20 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2421] whitespace-nowrap shrink-0"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5 shrink-0"
      >
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </svg>
      <span className="hidden sm:inline text-sm font-semibold tracking-tight">WhatsApp</span>
    </a>
  );
}
