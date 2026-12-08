import { DarkSpotlightSection, SpotlightGrid } from '../components/Spotlight';
import { WebsiteButton } from '../components/WebsiteButton';
import { HERO_CREDENTIALS, type RoutePath } from '../data/lumiereData';

type HomePageProps = {
  onNavigate: (path: RoutePath) => void;
};

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <DarkSpotlightSection
      id="home"
      className="min-h-[calc(100vh-140px)] flex items-center transition-colors duration-300"
      defaultPosition={{ xPct: 28, yPct: 36 }}
      showGrid
      showFloatingShapes
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-[52px] md:px-10 xl:px-[112px] lg:py-[72px] flex flex-col gap-[28px] lg:gap-[43px]">
        {/* Sector Label */}
        <div className="flex items-center gap-[12px]">
          <span className="h-[2px] w-[32px] shrink-0 bg-[#c6a15b]" />
          <p className="font-semibold text-[9px] sm:text-[10px] lg:text-[11px] leading-[14px] lg:leading-[17px] tracking-[0.65px] lg:tracking-[1.65px] text-[var(--text-secondary)]">
            PROFESSIONAL SECURITY &amp; INVESTIGATION SERVICES
          </p>
        </div>

        {/* Hero Composition */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <div className="flex flex-col gap-[24px] lg:gap-[28px] lg:max-w-[868px]">
            <div className="flex flex-col">
              <h1 className="font-heading font-extrabold text-[44px] sm:text-[66px] lg:text-[96px] leading-[46px] sm:leading-[68px] lg:leading-[92px] tracking-[-2.2px] lg:tracking-[-4.8px] text-[var(--text-primary)]">
                PROTECTING
                <span className="block text-gold-gradient leading-[48px] sm:leading-[70px] lg:leading-[96px] tracking-[-2.4px] lg:tracking-[-5px]">
                  WHAT MATTERS.
                </span>
              </h1>
              <p className="mt-2 font-heading font-bold text-[12px] sm:text-[14px] lg:text-[16px] leading-[21px] lg:leading-[31px] tracking-[1.1px] lg:tracking-[2.4px] text-[var(--text-primary)] opacity-95">
                SECURITY. TRUST. EXCELLENCE.
              </p>
            </div>

            <p className="max-w-[665px] font-normal text-[16px] lg:text-[19px] leading-[26px] lg:leading-[30px] text-[var(--text-secondary)]">
              Delivering professional security, executive protection and intelligence-driven
              investigative solutions to protect people, businesses and valuable assets.
            </p>

            <div className="flex flex-col sm:flex-row gap-[12px] w-full sm:w-auto">
              <WebsiteButton
                label="Explore Our Services"
                onClick={() => onNavigate('/services')}
                className="w-full sm:w-[216px]"
              />
              <WebsiteButton
                label="Request a Consultation"
                variant="outline"
                onClick={() => onNavigate('/consultation')}
                className="w-full sm:w-[224px]"
              />
            </div>
          </div>

          {/* Desktop Credentials Glass List */}
          <SpotlightGrid className="hidden lg:flex flex-col w-[285px] shrink-0 gap-2.5">
            {HERO_CREDENTIALS.map((cred) => (
              <div
                key={cred.number}
                className="spotlight-card flex items-start gap-[16px] px-4 py-[14px]"
              >
                <span className="relative z-10 font-semibold text-[11px] leading-[19px] tracking-[1px] text-[#c6a15b]">
                  {cred.number}
                </span>
                <span className="relative z-10 font-medium text-[15px] leading-[21px] text-[var(--text-primary)]">
                  {cred.label}
                </span>
              </div>
            ))}
          </SpotlightGrid>
        </div>

        {/* Mobile Credentials Strip */}
        <p className="lg:hidden font-semibold text-[12px] leading-[18px] tracking-[0.3px] text-[#c6a15b]">
          Established in 2009&nbsp;&nbsp;|&nbsp;&nbsp;Chennai, India
        </p>

        <div className="h-px w-full bg-[var(--border-subtle)]" />
      </div>
    </DarkSpotlightSection>
  );
}
