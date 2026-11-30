import {
  BRAND_NAME,
  BRAND_TAGLINE,
  buildWhatsAppUrl,
  CONTACT_PHONE,
  DEVELOPED_BY,
} from '../data/classyariData';

export function Footer() {
  return (
    <footer className="bg-[#0B2421] text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-teal-900/50">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-3">
            <a href="#home" className="inline-flex items-center gap-2.5 text-white">
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-lg bg-[#0F766E] text-white font-display font-bold text-base flex items-center justify-center shrink-0"
              >
                C
              </span>
              <span className="font-display font-bold text-lg tracking-tight text-white">
                {BRAND_NAME}
              </span>
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">{BRAND_TAGLINE}</p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-sm text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-[#6EE7B7] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#6EE7B7] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-[#6EE7B7] transition-colors">
                  Our Solutions
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#6EE7B7] transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[#6EE7B7] transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#6EE7B7] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Our Solutions */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-sm text-white">Our Solutions</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#school-software" className="hover:text-[#6EE7B7] transition-colors">
                  School Management Software
                </a>
              </li>
              <li>
                <a href="#teaching-app" className="hover:text-[#6EE7B7] transition-colors">
                  Teaching Application
                </a>
              </li>
              <li>
                <a href="#hardware" className="hover:text-[#6EE7B7] transition-colors">
                  Smart Classroom
                </a>
              </li>
              <li>
                <a href="#teaching-studio" className="hover:text-[#6EE7B7] transition-colors">
                  Teaching Studio
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display font-semibold text-sm text-white">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="font-mono tabular-nums text-white hover:text-[#6EE7B7] transition-colors"
                >
                  {CONTACT_PHONE}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl('Hello CLASSYARI, I would like to connect with your team.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#6EE7B7] transition-colors"
                >
                  WhatsApp Enquiry
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</p>
          <p>
            Developed by <span className="text-[#6EE7B7] font-medium">{DEVELOPED_BY}</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
