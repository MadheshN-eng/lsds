import type { RoutePath } from '../data/lumiereData';

export interface BreadcrumbItem {
  label: string;
  to?: RoutePath;
}

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  onNavigate: (path: RoutePath) => void;
};

export function Breadcrumbs({ items, onNavigate }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-[var(--text-muted)]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className="text-[#c6a15b]">
                  /
                </span>
              )}
              {item.to && !isLast ? (
                <button
                  type="button"
                  onClick={() => onNavigate(item.to!)}
                  className="cursor-pointer transition-colors hover:text-[#c6a15b] focus:outline-none focus-visible:underline"
                >
                  {item.label}
                </button>
              ) : (
                <span className="font-semibold text-[var(--text-primary)]" aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
