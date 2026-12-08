import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/Reveal';
import { DarkSpotlightSection, SpotlightGrid } from '../components/Spotlight';
import { WebsiteButton } from '../components/WebsiteButton';
import {
  SERVICES,
  SERVICE_CATEGORIES,
  type RoutePath,
} from '../data/lumiereData';

type ServiceDetailPageProps = {
  slug: string;
  onNavigate: (path: RoutePath) => void;
  onEnquireService: (serviceTitle: string) => void;
};

export function ServiceDetailPage({
  slug,
  onNavigate,
  onEnquireService,
}: ServiceDetailPageProps) {
  const category = SERVICE_CATEGORIES.find((c) => c.slug === slug);
  const serviceItem = SERVICES.find((s) => s.id === slug);

  // Fallback to Security Services if an unknown slug is visited
  const activeCategory =
    category ||
    (serviceItem
      ? SERVICE_CATEGORIES.find((c) => c.slug === serviceItem.categorySlug)
      : SERVICE_CATEGORIES[0]) ||
    SERVICE_CATEGORIES[0];

  const isSubService = Boolean(serviceItem && !category);
  const title = isSubService && serviceItem ? serviceItem.title : activeCategory.title;
  const subtitle =
    isSubService && serviceItem ? serviceItem.categoryTitle : activeCategory.tagline;
  const description =
    isSubService && serviceItem ? serviceItem.details : activeCategory.overview;
  const icon = isSubService && serviceItem ? serviceItem.icon : activeCategory.icon;
  const number = isSubService && serviceItem ? serviceItem.number : activeCategory.number;
  const isTechnology = Boolean(
    (isSubService && serviceItem?.isTechnology) || activeCategory.isTechnology
  );

  const scopeList =
    isSubService && serviceItem ? serviceItem.scopePoints : activeCategory.capabilities;

  const relatedServices = SERVICES.filter((s) =>
    isSubService
      ? s.categorySlug === activeCategory.slug && s.id !== serviceItem?.id
      : activeCategory.serviceSlugs.includes(s.id)
  );

  const otherCategories = SERVICE_CATEGORIES.filter((c) => c.slug !== activeCategory.slug);

  const breadcrumbItems = isSubService
    ? [
        { label: 'Home', to: '/' as RoutePath },
        { label: 'Services', to: '/services' as RoutePath },
        { label: activeCategory.title, to: `/services/${activeCategory.slug}` as RoutePath },
        { label: title },
      ]
    : [
        { label: 'Home', to: '/' as RoutePath },
        { label: 'Services', to: '/services' as RoutePath },
        { label: title },
      ];

  return (
    <DarkSpotlightSection
      className="py-[48px] lg:py-[72px]"
      showGrid={isTechnology}
      showFloatingShapes={isTechnology}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-[112px] flex flex-col gap-10 lg:gap-14">
        <div>
          <Breadcrumbs items={breadcrumbItems} onNavigate={onNavigate} />

          <Reveal>
            <div className="relative overflow-hidden glass-panel rounded-[18px] p-6 sm:p-8 lg:p-10 border-t-[3px] border-t-[#c6a15b]">
              {isTechnology && (
                <div
                  aria-hidden="true"
                  className="security-hex-pattern pointer-events-none absolute inset-0 opacity-60"
                />
              )}

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div className="flex flex-col gap-4 max-w-3xl">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#c6a15b]/40 bg-[#c6a15b]/12">
                      <img
                        src={icon}
                        alt=""
                        width={28}
                        height={28}
                        className="theme-svg-icon-gold block w-[28px] h-[28px]"
                      />
                    </div>
                    <span className="rounded-full bg-[#c6a15b] px-3 py-0.5 text-[11px] font-bold tracking-[1px] text-[#101f3b]">
                      {number}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#c6a15b]">
                      {subtitle}
                    </span>
                  </div>

                  <h1 className="font-heading font-extrabold text-[32px] sm:text-[42px] lg:text-[50px] leading-[38px] sm:leading-[48px] lg:leading-[56px] tracking-[-1.2px] text-[var(--text-primary)]">
                    {title}
                  </h1>
                  <p className="text-[15px] lg:text-[18px] leading-[25px] lg:leading-[28px] text-[var(--text-secondary)]">
                    {description}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                  <WebsiteButton
                    label={`Enquire: ${title}`}
                    onClick={() => onEnquireService(title)}
                  />
                  <WebsiteButton
                    label="All Services"
                    variant="outline"
                    onClick={() => onNavigate('/services')}
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Scope & Operational Highlights */}
        <Reveal delayMs={80}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            <div className="lg:col-span-7 glass-panel rounded-[16px] p-6 lg:p-8 flex flex-col gap-4">
              <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#c6a15b]">
                SCOPE &amp; CAPABILITIES
              </p>
              <h2 className="font-heading font-bold text-[22px] lg:text-[26px] text-[var(--text-primary)]">
                How LSDS Delivers {title}
              </h2>
              <ul className="flex flex-col gap-3 mt-1">
                {scopeList.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[14px] lg:text-[15px] leading-[22px] text-[var(--text-secondary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2 w-2 rounded-full bg-[#c6a15b] shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 glass-panel rounded-[16px] p-6 lg:p-8 flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-3">
                <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#c6a15b]">
                  CLIENT ASSURANCE
                </p>
                <h2 className="font-heading font-bold text-[20px] lg:text-[24px] text-[var(--text-primary)]">
                  Operational Standards
                </h2>
                <ul className="flex flex-col gap-2.5 text-[14px] leading-[21px] text-[var(--text-secondary)]">
                  {activeCategory.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#c6a15b] font-bold">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <WebsiteButton
                label="Schedule a Consultation"
                onClick={() => onEnquireService(title)}
                className="w-full"
              />
            </div>
          </div>
        </Reveal>

        {/* Related Services in Division */}
        {relatedServices.length > 0 && (
          <Reveal delayMs={120}>
            <div className="flex flex-col gap-4">
              <h2 className="font-heading font-bold text-[20px] lg:text-[24px] text-[var(--text-primary)]">
                {isSubService
                  ? `More in ${activeCategory.title}`
                  : `Capabilities in ${activeCategory.title}`}
              </h2>
              <SpotlightGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {relatedServices.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(`/services/${item.id}`)}
                    className="spotlight-card group text-left p-5 flex flex-col justify-between gap-4 cursor-pointer"
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <img
                        src={item.icon}
                        alt=""
                        width={24}
                        height={24}
                        className="theme-svg-icon-gold block w-6 h-6"
                      />
                      <span className="text-[11px] font-bold text-[#c6a15b]">{item.number}</span>
                    </div>
                    <div className="relative z-10 flex flex-col gap-1">
                      <h3 className="font-heading font-bold text-[17px] text-[var(--text-primary)] group-hover:text-[#c6a15b] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-[13px] leading-[19px] text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </div>
                    <span className="relative z-10 text-[12px] font-semibold text-[#c6a15b] inline-flex items-center gap-1">
                      <span>Explore</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                  </button>
                ))}
              </SpotlightGrid>
            </div>
          </Reveal>
        )}

        {/* Explore Other Divisions */}
        <Reveal delayMs={160}>
          <div className="flex flex-col gap-4">
            <h2 className="font-heading font-bold text-[18px] lg:text-[20px] text-[var(--text-primary)]">
              Explore Other Service Divisions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {otherCategories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => onNavigate(`/services/${cat.slug}`)}
                  className="glass-panel group text-left rounded-xl p-4 flex items-center justify-between gap-3 hover:border-[#c6a15b] cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={cat.icon}
                      alt=""
                      width={22}
                      height={22}
                      className="theme-svg-icon-gold block w-[22px] h-[22px] shrink-0"
                    />
                    <div>
                      <p className="font-heading font-bold text-[15px] text-[var(--text-primary)] group-hover:text-[#c6a15b] transition-colors">
                        {cat.title}
                      </p>
                      <p className="text-[12px] text-[var(--text-muted)]">{cat.number} / Division</p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-[#c6a15b] transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </DarkSpotlightSection>
  );
}
