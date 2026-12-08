import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/Reveal';
import { DarkSpotlightSection, SpotlightGrid } from '../components/Spotlight';
import { WebsiteButton } from '../components/WebsiteButton';
import { SERVICES, SERVICE_CATEGORIES, type RoutePath } from '../data/lumiereData';

type ServicesPageProps = {
  onNavigate: (path: RoutePath) => void;
  onEnquireService: (serviceTitle: string) => void;
};

export function ServicesPage({ onNavigate, onEnquireService }: ServicesPageProps) {
  return (
    <DarkSpotlightSection className="py-[48px] lg:py-[72px]" showGrid={false}>
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-[112px] flex flex-col gap-12 lg:gap-16">
        <div>
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
            onNavigate={onNavigate}
          />

          <Reveal>
            <div className="flex flex-col gap-3 max-w-3xl">
              <p className="font-bold text-[11px] leading-[17px] tracking-[1.8px] text-[#c6a15b]">
                01 / SERVICES
              </p>
              <h1 className="font-heading font-extrabold text-[34px] sm:text-[46px] lg:text-[56px] leading-[38px] sm:leading-[50px] lg:leading-[60px] tracking-[-1.4px] lg:tracking-[-2.2px] text-[var(--text-primary)]">
                Security &amp; <span className="text-gold-gradient">Investigation Services</span>
              </h1>
              <p className="text-[15px] lg:text-[18px] leading-[25px] lg:leading-[28px] text-[var(--text-secondary)]">
                Explore our four specialized divisions and twelve operational capabilities designed
                to protect people, enterprises and critical assets.
              </p>
            </div>
          </Reveal>
        </div>

        {/* 4 Core Service Divisions */}
        <Reveal delayMs={60}>
          <div className="flex flex-col gap-5">
            <h2 className="font-heading font-bold text-[22px] lg:text-[26px] text-[var(--text-primary)]">
              Core Practice Divisions
            </h2>
            <SpotlightGrid className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
              {SERVICE_CATEGORIES.map((category) => (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => onNavigate(`/services/${category.slug}`)}
                  className={`spotlight-card group text-left p-6 lg:p-7 flex flex-col justify-between gap-5 cursor-pointer border-t-[3px] border-t-[#c6a15b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a15b] ${
                    category.isTechnology ? 'overflow-hidden' : ''
                  }`}
                >
                  {category.isTechnology && (
                    <div
                      aria-hidden="true"
                      className="security-hex-pattern pointer-events-none absolute inset-0 opacity-60"
                    />
                  )}
                  <div className="relative z-10 flex items-start justify-between gap-4 w-full">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#c6a15b]/35 bg-[#c6a15b]/10">
                      <img
                        src={category.icon}
                        alt=""
                        width={26}
                        height={26}
                        className="theme-svg-icon-gold block w-[26px] h-[26px]"
                      />
                    </div>
                    <span className="rounded-full border border-[#c6a15b]/35 px-2.5 py-0.5 text-[11px] font-bold tracking-[1px] text-[#c6a15b]">
                      {category.number}
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-col gap-2">
                    <p className="text-[11px] font-bold uppercase tracking-[1.3px] text-[#c6a15b]">
                      {category.tagline}
                    </p>
                    <h3 className="font-heading font-bold text-[23px] lg:text-[26px] leading-[29px] text-[var(--text-primary)] group-hover:text-[#c6a15b] transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-[14px] lg:text-[15px] leading-[22px] text-[var(--text-secondary)]">
                      {category.summary}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between pt-2 border-t border-[var(--border-subtle)] text-[13px] font-semibold text-[#c6a15b]">
                    <span>View Division Details</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-1.5"
                    >
                      →
                    </span>
                  </div>
                </button>
              ))}
            </SpotlightGrid>
          </div>
        </Reveal>

        {/* All 12 Specialized Capabilities */}
        <Reveal delayMs={120}>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
              <div>
                <h2 className="font-heading font-bold text-[22px] lg:text-[26px] text-[var(--text-primary)]">
                  All Specialized Capabilities
                </h2>
                <p className="text-[14px] text-[var(--text-muted)] mt-1">
                  Select any capability to view full scope details or request a tailored proposal.
                </p>
              </div>
            </div>

            <SpotlightGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 lg:gap-4">
              {SERVICES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onNavigate(`/services/${service.id}`)}
                  className="spotlight-card group text-left flex flex-col justify-between gap-4 min-h-[176px] p-5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a15b]"
                >
                  {service.isTechnology && (
                    <div
                      aria-hidden="true"
                      className="security-hex-pattern pointer-events-none absolute inset-0 rounded-[14px] opacity-35"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between w-full">
                    <div className="size-[28px] shrink-0 transition-transform duration-200 group-hover:scale-105">
                      <img
                        src={service.icon}
                        alt=""
                        width={28}
                        height={28}
                        className="theme-svg-icon-gold block w-[28px] h-[28px]"
                      />
                    </div>
                    <span className="rounded-full bg-[#c6a15b]/15 px-2.5 py-0.5 font-bold text-[10px] tracking-[0.8px] text-[#c6a15b] group-hover:bg-[#c6a15b] group-hover:text-[#101f3b] transition-colors">
                      {service.number}
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-col gap-1.5">
                    <h3 className="font-heading font-bold text-[17px] lg:text-[18px] leading-[22px] text-[var(--text-primary)] group-hover:text-[#c6a15b] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-[13px] leading-[19px] text-[var(--text-secondary)]">
                      {service.description}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between text-[12px] font-semibold text-[#c6a15b] pt-1">
                    <span>{service.categoryTitle}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </div>
                </button>
              ))}
            </SpotlightGrid>
          </div>
        </Reveal>

        {/* Bottom CTA */}
        <Reveal delayMs={160}>
          <div className="glass-panel rounded-[16px] p-6 lg:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <h2 className="font-heading font-bold text-[22px] lg:text-[26px] text-[var(--text-primary)]">
                Need a customized security &amp; investigative deployment?
              </h2>
              <p className="text-[14px] lg:text-[15px] text-[var(--text-secondary)]">
                Tell us your site priorities and scope for a confidential consultation.
              </p>
            </div>
            <WebsiteButton
              label="Request a Consultation"
              onClick={() => onEnquireService('')}
              className="shrink-0"
            />
          </div>
        </Reveal>
      </div>
    </DarkSpotlightSection>
  );
}
