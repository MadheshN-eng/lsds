import React, { useCallback, useEffect, useRef } from 'react';

type HeroSpotlightSectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
  defaultPosition?: { xPct: number; yPct: number };
  showGrid?: boolean;
  showFloatingShapes?: boolean;
};

/**
 * Interactive spotlight section with subtle gold radial glow, animated spotlight,
 * optional tactical grid overlay, and floating geometric security accents.
 */
export function DarkSpotlightSection({
  id,
  className = '',
  children,
  defaultPosition = { xPct: 30, yPct: 36 },
  showGrid = true,
  showFloatingShapes = false,
}: HeroSpotlightSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const coordsRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const applySpot = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;
    const { x, y, active } = coordsRef.current;
    if (active) {
      el.style.setProperty('--hero-spot-x', `${x}px`);
      el.style.setProperty('--hero-spot-y', `${y}px`);
      el.style.setProperty('--hero-spot-strength', '1');
    } else {
      el.style.setProperty('--hero-spot-x', `${defaultPosition.xPct}%`);
      el.style.setProperty('--hero-spot-y', `${defaultPosition.yPct}%`);
      el.style.setProperty('--hero-spot-strength', '0.93');
    }
    rafRef.current = null;
  }, [defaultPosition.xPct, defaultPosition.yPct]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    el.style.setProperty('--hero-spot-x', `${defaultPosition.xPct}%`);
    el.style.setProperty('--hero-spot-y', `${defaultPosition.yPct}%`);
    el.style.setProperty('--hero-spot-strength', '0.93');
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [defaultPosition.xPct, defaultPosition.yPct]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      coordsRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(applySpot);
      }
    },
    [applySpot]
  );

  const handlePointerLeave = useCallback(() => {
    coordsRef.current.active = false;
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(applySpot);
    }
  }, [applySpot]);

  return (
    <section
      id={id}
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Subtle Ambient Gold Radial Glow behind Hero Headline */}
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute -top-24 left-[8%] h-[315px] w-[390px] rounded-full blur-[90px]"
        style={{
          background:
            'radial-gradient(circle, rgba(242,201,76,0.18) 0%, rgba(198,161,91,0.102) 45%, transparent 75%)',
        }}
      />

      {/* Interactive Cursor-Following Gold & Navy Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: 'var(--hero-spot-strength, 0.93)',
          background: `
            radial-gradient(
              clamp(195px, 31.5vw, 495px) clamp(165px, 25.5vw, 375px) at var(--hero-spot-x, 30%) var(--hero-spot-y, 36%),
              rgba(242, 201, 76, 0.158) 0%,
              rgba(198, 161, 91, 0.123) 28%,
              rgba(59, 102, 178, 0.18) 56%,
              transparent 86%
            )
          `,
        }}
      />

      {/* Responsive Tactical Grid illuminated under the spotlight */}
      {showGrid && (
        <div
          aria-hidden="true"
          className="tactical-grid-pattern pointer-events-none absolute inset-0"
          style={{
            WebkitMaskImage:
              'radial-gradient(clamp(165px, 28.5vw, 405px) circle at var(--hero-spot-x, 30%) var(--hero-spot-y, 36%), rgba(0,0,0,1) 0%, rgba(0,0,0,0.39) 52%, transparent 86%)',
            maskImage:
              'radial-gradient(clamp(165px, 28.5vw, 405px) circle at var(--hero-spot-x, 30%) var(--hero-spot-y, 36%), rgba(0,0,0,1) 0%, rgba(0,0,0,0.39) 52%, transparent 86%)',
          }}
        />
      )}

      {/* Subtle Floating Geometric Security Accents */}
      {showFloatingShapes && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="animate-float-slow absolute right-[8%] top-[14%] h-24 w-24 rounded-2xl border border-[#c6a15b]/20 rotate-12 hidden md:block" />
          <div
            className="animate-float-slow absolute right-[18%] bottom-[16%] h-14 w-14 rounded-full border border-[#c6a15b]/25 hidden lg:block"
            style={{ animationDelay: '-3.5s' }}
          />
          <div
            className="animate-float-slow absolute left-[4%] bottom-[18%] h-10 w-10 rounded-lg border border-[#c6a15b]/15 rotate-45 hidden md:block"
            style={{ animationDelay: '-5s' }}
          />
        </div>
      )}

      <div className="relative z-10">{children}</div>
    </section>
  );
}

type SpotlightGridProps = {
  className?: string;
  children: React.ReactNode;
};

/**
 * Container that tracks the pointer across all child `.spotlight-card` elements
 * so the cursor-following gold light glides continuously across cards and borders.
 */
export function SpotlightGrid({ className = '', children }: SpotlightGridProps) {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastPointer = useRef<{ clientX: number; clientY: number } | null>(null);

  const updateCards = useCallback(() => {
    const grid = gridRef.current;
    const pointer = lastPointer.current;
    if (!grid || !pointer) {
      rafRef.current = null;
      return;
    }

    const cards = grid.querySelectorAll<HTMLElement>('.spotlight-card');
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = pointer.clientX - rect.left;
      const y = pointer.clientY - rect.top;

      const dx = Math.max(rect.left - pointer.clientX, 0, pointer.clientX - rect.right);
      const dy = Math.max(rect.top - pointer.clientY, 0, pointer.clientY - rect.bottom);
      const distance = Math.hypot(dx, dy);

      card.style.setProperty('--spot-x', `${x}px`);
      card.style.setProperty('--spot-y', `${y}px`);
      card.style.setProperty('--spot-opacity', distance < 180 ? '1' : '0');
    });

    rafRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      lastPointer.current = { clientX: e.clientX, clientY: e.clientY };
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(updateCards);
      }
    },
    [updateCards]
  );

  const handlePointerLeave = useCallback(() => {
    lastPointer.current = null;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const grid = gridRef.current;
    if (!grid) return;
    grid.querySelectorAll<HTMLElement>('.spotlight-card').forEach((card) => {
      card.style.setProperty('--spot-opacity', '0');
    });
  }, []);

  return (
    <div
      ref={gridRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
    >
      {children}
    </div>
  );
}
