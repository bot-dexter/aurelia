import { ArrowUp, Mail, MessageCircle } from 'lucide-react';
import { SERVICES_DATA } from '../../data/services';
import { buildWhatsAppUrl, NAV_LINKS, SITE_CONFIG } from '../../data/siteConfig';
import { BrandMark } from '../ui/BrandMark';
import { InstagramIcon } from '../ui/Icons';

interface FooterProps {
  onNavigateSection: (href: string) => void;
  onSelectService: (serviceTitle: string) => void;
}

export function Footer({ onNavigateSection, onSelectService }: FooterProps) {
  return (
    <footer className="relative border-t border-[#D4AF77]/18 bg-[#060608] pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('#hero');
              }}
              className="inline-flex items-center gap-3"
            >
              <BrandMark className="h-10 w-10 text-[#D4AF77]" />
              <div>
                <p className="font-display text-2xl tracking-[0.26em] text-[#F5F1EA]">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.34em] text-[#D4AF77]/80">
                  {SITE_CONFIG.brandTagline}
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#B5ADA0]">
              Creating immersive weddings, architectural corporate productions, private soirées,
              and live entertainment crafted to linger in memory long after the lights dim.
            </p>

            {/* Direct Channels */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111115] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F1EA] transition-colors hover:border-[#D4AF77] hover:text-[#D4AF77]"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#D4AF77]" />
                <span>{SITE_CONFIG.instagramHandle}</span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111115] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F1EA] transition-colors hover:border-[#D4AF77] hover:text-[#D4AF77]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#D4AF77]" />
                <span>WhatsApp</span>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111115] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F1EA] transition-colors hover:border-[#D4AF77] hover:text-[#D4AF77]"
              >
                <Mail className="h-3.5 w-3.5 text-[#D4AF77]" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#D4AF77]">
              Navigation
            </h4>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(item.href);
                    }}
                    className="text-sm text-[#B5ADA0] transition-colors hover:text-[#F5F1EA]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Quick Select Column */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#D4AF77]">
              Services
            </h4>
            <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="text-left text-sm text-[#B5ADA0] transition-colors hover:text-[#D4AF77]"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Closing Signature */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center sm:pr-52">
          <div className="space-y-1">
            <p className="font-mono text-[11px] text-[#787066]">
              &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName} ({SITE_CONFIG.instagramHandle}). All rights reserved.
            </p>
            <p className="font-display text-base italic text-[#D4AF77]/85">
              Crafted for moments that transcend the ordinary.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigateSection('#hero')}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111115] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F1EA] transition-colors hover:border-[#D4AF77] hover:text-[#D4AF77]"
          >
            <span>Back To Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#D4AF77]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
