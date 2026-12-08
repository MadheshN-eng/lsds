import { CONTACT_INFO, type RoutePath } from '../data/lumiereData';

type FooterProps = {
  onNavigate: (path: RoutePath) => void;
};

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer
      className="border-t border-[var(--border-subtle)] py-[32px] lg:py-[40px] transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-surface)' }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-[112px] flex flex-col gap-[24px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="text-left cursor-pointer focus:outline-none"
            >
              <p className="font-heading font-extrabold text-[18px] lg:text-[22px] leading-[22px] lg:leading-[24px] tracking-[1.4px] text-[var(--text-primary)]">
                LUMIERE
              </p>
              <p className="font-semibold text-[8px] lg:text-[9px] leading-[14px] tracking-[0.5px] lg:tracking-[1px] text-[#c6a15b]">
                SECURITY &amp; DETECTIVE SERVICES (LSDS)
              </p>
            </button>
            <p className="font-normal text-[12px] leading-[18px] text-[var(--text-muted)] mt-0.5">
              Protecting What Matters. Delivering Excellence.
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#c6a15b]/40 px-4 py-1.5 text-[12.5px] font-semibold text-[#c6a15b] transition-all hover:bg-[#c6a15b] hover:text-[#101f3b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a15b]"
          >
            <span>Back to top</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>

        <div className="h-px w-full bg-[var(--border-subtle)]" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-[12px] text-[var(--text-muted)]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span>{CONTACT_INFO.location}</span>
            <a
              href={`tel:+91${CONTACT_INFO.phones[0]}`}
              className="hover:text-[#c6a15b] transition-colors"
            >
              +91 {CONTACT_INFO.phones[0]}
            </a>
            <a
              href={`tel:+91${CONTACT_INFO.phones[1]}`}
              className="hover:text-[#c6a15b] transition-colors"
            >
              +91 {CONTACT_INFO.phones[1]}
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="hover:text-[#c6a15b] transition-colors"
            >
              {CONTACT_INFO.email}
            </a>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#c6a15b] hover:underline"
            >
              WhatsApp ↗
            </a>
          </div>
          <p className="text-[11px]">{CONTACT_INFO.licence}</p>
        </div>
      </div>
    </footer>
  );
}
