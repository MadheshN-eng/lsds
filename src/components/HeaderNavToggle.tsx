import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export interface NavItem {
  id: string;
  label: string;
}

type HeaderNavToggleProps = {
  items: readonly NavItem[];
  activeId: string;
  onSelect: (id: string) => void;
  variant: 'desktop' | 'mobile';
  ariaLabel: string;
};

/**
 * Segmented navigation bar with a smooth sliding gold (#c6a15b) toggle pill
 * matching the primary gold accent used across the Lumiere website.
 */
export function HeaderNavToggle({
  items,
  activeId,
  onSelect,
  variant,
  ariaLabel,
}: HeaderNavToggleProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const measurePill = useCallback(() => {
    const activeButton = buttonRefs.current[activeId];
    if (!activeButton) {
      setPill((prev) => (prev.ready ? { ...prev, ready: false } : prev));
      return;
    }
    setPill({
      left: activeButton.offsetLeft,
      width: activeButton.offsetWidth,
      ready: true,
    });
  }, [activeId]);

  useLayoutEffect(() => {
    measurePill();
  }, [measurePill]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => measurePill());
    observer.observe(container);
    window.addEventListener('resize', measurePill);

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measurePill();
      });
    }

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener('resize', measurePill);
    };
  }, [measurePill]);

  const isMobile = variant === 'mobile';

  return (
    <nav
      ref={containerRef}
      aria-label={ariaLabel}
      className={`relative ${
        isMobile ? 'grid w-full' : 'inline-flex items-center gap-1'
      }`}
      style={
        isMobile
          ? { gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }
          : undefined
      }
    >
      {/* Sliding Gold Oval Toggle Indicator */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 bottom-0 rounded-full bg-[#c6a15b] shadow-[0_2px_10px_rgba(198,161,91,0.35)] transition-all duration-300 ease-out ${
          pill.ready ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: `translateX(${pill.left}px)`,
          width: `${pill.width}px`,
        }}
      />

      {items.map((link) => {
        const isActive = activeId === link.id;
        return (
          <button
            key={link.id}
            ref={(el) => {
              buttonRefs.current[link.id] = el;
            }}
            type="button"
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onSelect(link.id)}
            className={`relative z-10 cursor-pointer rounded-full transition-colors duration-200 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101f3b] ${
              isMobile
                ? 'py-[6px] px-1 text-center text-[11.5px] leading-[17px]'
                : 'px-4 lg:px-5 py-[7px] text-[13px] lg:text-[14px] leading-[20px] whitespace-nowrap'
            } ${
              isActive
                ? `font-semibold text-[#101f3b] ${!pill.ready ? 'bg-[#c6a15b]' : ''}`
                : 'font-medium text-[#4b5870] hover:text-[#101f3b]'
            }`}
          >
            {link.label}
          </button>
        );
      })}
    </nav>
  );
}
