import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/Reveal';
import { DarkSpotlightSection, SpotlightGrid } from '../components/Spotlight';
import { WebsiteButton } from '../components/WebsiteButton';
import { ABOUT_DATA, CONTACT_INFO, type RoutePath } from '../data/lumiereData';

type AboutPageProps = {
  onNavigate: (path: RoutePath) => void;
};

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <DarkSpotlightSection className="py-[48px] lg:py-[72px]" showGrid={false}>
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-[112px] flex flex-col gap-12 lg:gap-16">
        <div>
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
            onNavigate={onNavigate}
          />

          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
              <div className="lg:col-span-6 flex flex-col gap-3">
                <p className="font-bold text-[11px] leading-[17px] tracking-[1.8px] text-[#c6a15b]">
                  COMPANY PROFILE
                </p>
                <h1 className="font-heading font-extrabold text-[36px] sm:text-[46px] lg:text-[56px] leading-[40px] sm:leading-[50px] lg:leading-[60px] tracking-[-1.4px] lg:tracking-[-2.2px] text-[var(--text-primary)]">
                  ABOUT <span className="text-gold-gradient">LUMIERE</span>
                </h1>
                <p className="font-heading font-bold text-[20px] lg:text-[24px] leading-[28px] lg:leading-[32px] text-[#c6a15b]">
                  Professional Security. Trusted Expertise.
                </p>
                <p className="mt-2 text-[15px] lg:text-[17px] leading-[26px] text-[var(--text-secondary)]">
                  {ABOUT_DATA.summary}
                </p>
                <p className="text-[14px] lg:text-[15px] leading-[24px] text-[var(--text-muted)]">
                  {ABOUT_DATA.historyNote}
                </p>
              </div>

              {/* Founder & Heritage Glass Panel */}
              <div className="lg:col-span-6 glass-panel rounded-[16px] p-6 lg:p-8 flex flex-col gap-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] p-4">
                    <p className="text-[11px] font-bold uppercase tracking-[1.2px] text-[#c6a15b]">
                      Established
                    </p>
                    <p className="mt-1 font-heading font-extrabold text-[30px] lg:text-[36px] leading-[38px] text-[var(--text-primary)]">
                      {ABOUT_DATA.foundedYear}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] p-4">
                    <p className="text-[11px] font-bold uppercase tracking-[1.2px] text-[#c6a15b]">
                      Corporate Office
                    </p>
                    <p className="mt-1 font-heading font-extrabold text-[22px] lg:text-[28px] leading-[38px] text-[var(--text-primary)]">
                      {ABOUT_DATA.headquarters}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[var(--border-subtle)] pt-5 flex flex-col gap-2">
                  <p className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#c6a15b]">
                    Leadership &amp; Founder
                  </p>
                  <h2 className="font-heading font-bold text-[22px] text-[var(--text-primary)]">
                    {ABOUT_DATA.founderName}
                  </h2>
                  <p className="text-[14px] leading-[22px] text-[var(--text-secondary)]">
                    {ABOUT_DATA.founderBackground}
                  </p>
                </div>

                <div className="border-t border-[var(--border-subtle)] pt-4 flex flex-col gap-1">
                  <p className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#c6a15b]">
                    Government Licensing
                  </p>
                  <p className="text-[13px] font-medium text-[var(--text-secondary)]">
                    {CONTACT_INFO.licence}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Vision, Mission & Core Values Glass Panels */}
        <Reveal delayMs={80}>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <p className="font-bold text-[11px] tracking-[1.8px] text-[#c6a15b]">
                GUIDING PRINCIPLES
              </p>
              <h2 className="font-heading font-extrabold text-[28px] lg:text-[38px] leading-[34px] lg:leading-[44px] tracking-[-1px] text-[var(--text-primary)]">
                Vision, Mission &amp; <span className="text-gold-gradient">Core Values</span>
              </h2>
            </div>

            <SpotlightGrid className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
              {ABOUT_DATA.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="spotlight-card p-6 lg:p-7 flex flex-col gap-3 border-t-[3px] border-t-[#c6a15b]"
                >
                  <p className="relative z-10 text-[11px] font-bold uppercase tracking-[1.3px] text-[#c6a15b]">
                    {pillar.subtitle}
                  </p>
                  <h3 className="relative z-10 font-heading font-bold text-[22px] lg:text-[24px] leading-[28px] text-[var(--text-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="relative z-10 text-[14px] lg:text-[15px] leading-[23px] text-[var(--text-secondary)]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </SpotlightGrid>
          </div>
        </Reveal>

        {/* Key Strengths */}
        <Reveal delayMs={140}>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <p className="font-bold text-[11px] tracking-[1.8px] text-[#c6a15b]">
                WHY LUMIERE
              </p>
              <h2 className="font-heading font-extrabold text-[28px] lg:text-[38px] leading-[34px] lg:leading-[44px] tracking-[-1px] text-[var(--text-primary)]">
                Operational <span className="text-gold-gradient">Strengths</span>
              </h2>
            </div>

            <SpotlightGrid className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
              {ABOUT_DATA.strengths.map((item) => (
                <div key={item.number} className="spotlight-card p-6 flex flex-col gap-2.5">
                  <span className="relative z-10 font-bold text-[12px] tracking-[1.2px] text-[#c6a15b]">
                    {item.number}
                  </span>
                  <h3 className="relative z-10 font-heading font-bold text-[20px] leading-[26px] text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="relative z-10 text-[14px] leading-[22px] text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </SpotlightGrid>
          </div>
        </Reveal>

        {/* Internal Links CTA Strip */}
        <Reveal delayMs={180}>
          <div className="glass-panel rounded-[16px] p-6 lg:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <h2 className="font-heading font-bold text-[22px] lg:text-[26px] text-[var(--text-primary)]">
                Ready to discuss security or investigative support?
              </h2>
              <p className="text-[14px] lg:text-[15px] text-[var(--text-secondary)]">
                Explore our specialized service divisions or schedule a confidential consultation
                with our Chennai team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <WebsiteButton
                label="Explore Services"
                variant="outline"
                onClick={() => onNavigate('/services')}
              />
              <WebsiteButton
                label="Request a Consultation"
                onClick={() => onNavigate('/consultation')}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </DarkSpotlightSection>
  );
}
