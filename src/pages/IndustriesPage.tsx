import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/Reveal';
import { DarkSpotlightSection, SpotlightGrid } from '../components/Spotlight';
import { WebsiteButton } from '../components/WebsiteButton';
import { INDUSTRIES, SERVICES, type RoutePath } from '../data/lumiereData';

type IndustriesPageProps = {
  onNavigate: (path: RoutePath) => void;
  onEnquireService: (serviceTitle: string) => void;
};

export function IndustriesPage({ onNavigate, onEnquireService }: IndustriesPageProps) {
  const findServiceSlug = (serviceTitle: string): RoutePath => {
    const match = SERVICES.find((s) => s.title.toLowerCase() === serviceTitle.toLowerCase());
    return match ? (`/services/${match.id}` as RoutePath) : '/services';
  };

  return (
    <DarkSpotlightSection className="py-[48px] lg:py-[72px]" showGrid={false}>
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-[112px] flex flex-col gap-10 lg:gap-14">
        <div>
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Industries' }]}
            onNavigate={onNavigate}
          />

          <Reveal>
            <div className="flex flex-col gap-3 max-w-3xl">
              <p className="font-bold text-[11px] leading-[17px] tracking-[1.8px] text-[#c6a15b]">
                04 / INDUSTRIES
              </p>
              <h1 className="font-heading font-extrabold text-[34px] sm:text-[46px] lg:text-[56px] leading-[38px] sm:leading-[50px] lg:leading-[60px] tracking-[-1.4px] lg:tracking-[-2.2px] text-[var(--text-primary)]">
                Sectors <span className="text-gold-gradient">We Serve</span>
              </h1>
              <p className="text-[15px] lg:text-[18px] leading-[25px] lg:leading-[28px] text-[var(--text-secondary)]">
                Lumiere Security &amp; Detective Services delivers tailored protection and
                investigative solutions across Corporate, Healthcare, Hospitality and Industrial
                sectors — each with precision, compliance and care.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delayMs={80}>
          <SpotlightGrid className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.id}
                className="spotlight-card p-6 lg:p-8 flex flex-col justify-between gap-6 border-l-[3px] border-l-[#c6a15b]"
              >
                <div className="relative z-10 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-[#c6a15b]/15 px-3 py-0.5 text-[11px] font-bold tracking-[1px] text-[#c6a15b]">
                      {industry.number}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[var(--text-muted)]">
                      {industry.subtitle}
                    </span>
                  </div>

                  <h2 className="font-heading font-bold text-[24px] lg:text-[28px] leading-[30px] text-[var(--text-primary)]">
                    {industry.title}
                  </h2>
                  <p className="text-[14px] lg:text-[15px] leading-[22px] text-[var(--text-secondary)]">
                    {industry.description}
                  </p>

                  <ul className="mt-2 flex flex-col gap-2">
                    {industry.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-2.5 text-[13px] lg:text-[14px] leading-[20px] text-[var(--text-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#c6a15b] shrink-0"
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 flex flex-col gap-3 pt-4 border-t border-[var(--border-subtle)]">
                  <p className="text-[11px] font-bold uppercase tracking-[1.2px] text-[#c6a15b]">
                    Recommended Services
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {industry.recommendedServices.map((svcName) => (
                      <button
                        key={svcName}
                        type="button"
                        onClick={() => onNavigate(findServiceSlug(svcName))}
                        className="cursor-pointer rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] px-3 py-1 text-[12px] font-medium text-[var(--text-primary)] transition-colors hover:border-[#c6a15b] hover:text-[#c6a15b]"
                      >
                        {svcName} →
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </SpotlightGrid>
        </Reveal>

        <Reveal delayMs={140}>
          <div className="glass-panel rounded-[16px] p-6 lg:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <h2 className="font-heading font-bold text-[22px] lg:text-[26px] text-[var(--text-primary)]">
                Discuss security or investigation needs for your sector
              </h2>
              <p className="text-[14px] lg:text-[15px] text-[var(--text-secondary)]">
                Speak directly with our Chennai operations leadership to plan coverage for your
                premises.
              </p>
            </div>
            <WebsiteButton
              label="Request a Consultation"
              onClick={() => onEnquireService('Manned Security')}
              className="shrink-0"
            />
          </div>
        </Reveal>
      </div>
    </DarkSpotlightSection>
  );
}
