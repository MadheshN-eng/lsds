import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect, useRef, useState } from 'react';
import { CONTACT_INFO } from '../data/lumiereData';

const INITIAL_ZOOM = 13;
const MIN_ZOOM = 10;
const MAX_ZOOM = 18;
// Slight northward view offset so the floating callout clears top-left controls on mobile
const VIEW_CENTER_LAT_OFFSET = 0.0085;

// Keep panning comfortably within the Greater Chennai region
const CHENNAI_BOUNDS = L.latLngBounds([12.82, 80.05], [13.12, 80.32]);

export function OfficeLocationMap() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [zoom, setZoom] = useState<number>(INITIAL_ZOOM);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    const { lat, lng } = CONTACT_INFO.coordinates;

    const map = L.map(container, {
      center: [lat + VIEW_CENTER_LAT_OFFSET, lng],
      zoom: INITIAL_ZOOM,
      minZoom: MIN_ZOOM,
      maxZoom: MAX_ZOOM,
      maxBounds: CHENNAI_BOUNDS,
      maxBoundsViscosity: 0.75,
      zoomControl: false,
      scrollWheelZoom: true,
      dragging: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: MAX_ZOOM,
    }).addTo(map);

    const markerIcon = L.divIcon({
      className: 'lsds-custom-map-marker',
      html: `
        <div data-map-control="true" style="position:relative;display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
          <a
            href="${CONTACT_INFO.mapShortUrl}"
            target="_blank"
            rel="noopener noreferrer"
            style="display:block;min-width:236px;max-width:270px;background:#f8d4b4;color:#202938;border:1px solid rgba(16,31,59,0.16);border-radius:6px;padding:10px 14px;box-shadow:0 10px 26px rgba(16,31,59,0.28);text-decoration:none;margin-bottom:8px;"
          >
            <div style="font-family:Manrope,Inter,sans-serif;font-weight:700;font-size:13.5px;line-height:18px;color:#101f3b;">
              Lumiere Security and Detective Services
            </div>
            <div style="font-family:Inter,sans-serif;font-weight:500;font-size:11.5px;line-height:16px;color:#4b5870;margin-top:2px;">
              Madipakkam
            </div>
          </a>
          <svg width="30" height="38" viewBox="0 0 30 38" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 4px 6px rgba(16,31,59,0.4));">
            <path d="M15 0C6.71573 0 0 6.71573 0 15C0 25.5 15 38 15 38C15 38 30 25.5 30 15C30 6.71573 23.2843 0 15 0Z" fill="#2b6cb0"/>
            <circle cx="15" cy="14" r="5.5" fill="#ffffff"/>
          </svg>
        </div>
      `,
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });

    L.marker([lat, lng], { icon: markerIcon }).addTo(map);

    map.on('zoomend', () => {
      setZoom(map.getZoom());
    });

    // Smooth cursor-move panning inside the map (in addition to click-and-drag and wheel zoom)
    let lastPos: { x: number; y: number } | null = null;
    let isPointerDown = false;

    const handlePointerDown = () => {
      isPointerDown = true;
      lastPos = null;
    };

    const handlePointerUp = () => {
      isPointerDown = false;
      lastPos = null;
    };

    const handlePointerMove = (e: PointerEvent) => {
      // Let touch devices use native Leaflet touch-drag and avoid double-panning while mouse button is held
      if (e.pointerType === 'touch' || isPointerDown || e.buttons !== 0) {
        lastPos = null;
        return;
      }

      // Pause hover-pan when cursor is over UI buttons, links, or attribution
      const target = e.target as HTMLElement | null;
      if (
        target?.closest('[data-map-control="true"]') ||
        target?.closest('.leaflet-control-attribution')
      ) {
        lastPos = null;
        return;
      }

      if (!lastPos) {
        lastPos = { x: e.clientX, y: e.clientY };
        return;
      }

      const dx = e.clientX - lastPos.x;
      const dy = e.clientY - lastPos.y;
      lastPos = { x: e.clientX, y: e.clientY };

      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;

      // Move mouse up (dy < 0) -> map shifts up; move mouse down (dy > 0) -> map shifts down
      map.panBy([-dx, -dy], { animate: false });
    };

    const handlePointerLeave = () => {
      lastPos = null;
      isPointerDown = false;
    };

    container.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    mapInstanceRef.current = map;

    return () => {
      container.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  const handleZoomIn = () => {
    mapInstanceRef.current?.zoomIn();
  };

  const handleZoomOut = () => {
    mapInstanceRef.current?.zoomOut();
  };

  const handleRecenter = () => {
    const { lat, lng } = CONTACT_INFO.coordinates;
    mapInstanceRef.current?.setView([lat + VIEW_CENTER_LAT_OFFSET, lng], INITIAL_ZOOM, {
      animate: true,
    });
  };

  return (
    <div className="glass-panel rounded-[18px] p-2 sm:p-3 overflow-hidden">
      <div className="relative h-[340px] sm:h-[380px] lg:h-[420px] w-full rounded-[12px] overflow-hidden bg-[#dbe6f2]">
        <div
          ref={mapContainerRef}
          aria-label="Interactive map of Lumiere Security & Detective Services office in Madipakkam, Chennai"
          className="h-full w-full z-0"
        />

        {/* Top-Left Get Direction Button */}
        <a
          data-map-control="true"
          href={CONTACT_INFO.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            e.preventDefault();
            const win = window.open(CONTACT_INFO.directionsUrl, '_blank', 'noopener,noreferrer');
            if (!win) {
              window.location.assign(CONTACT_INFO.directionsUrl);
            }
          }}
          className="absolute left-3.5 top-3.5 z-[450] inline-flex items-center gap-2 rounded-[6px] border border-[#101f3b]/15 bg-[#f8d4b4] px-3.5 py-2 text-[12.5px] font-semibold text-[#101f3b] shadow-[0_6px_18px_rgba(16,31,59,0.22)] transition-all hover:bg-[#f4c69e] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101f3b]"
        >
          <span>Get Direction</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4 text-[#101f3b]"
          >
            <path d="M10.7 1.7a1 1 0 00-1.4 0l-7.6 7.6a1 1 0 000 1.4l7.6 7.6a1 1 0 001.4 0l7.6-7.6a1 1 0 000-1.4l-7.6-7.6zm2.6 8.3l-2.6 2.6v-1.6H7.5v2.2H6v-3.2a.8.8 0 01.8-.8h3.9V7.4L13.3 10z" />
          </svg>
        </a>

        {/* Subtle Bottom-Left Hint */}
        <div
          data-map-control="true"
          className="pointer-events-none absolute bottom-3 left-3.5 z-[450] hidden sm:inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-[#101f3b] shadow-sm backdrop-blur-sm"
        >
          Move cursor or drag to pan · Scroll or +/− to zoom
        </div>

        {/* Bottom-Right Map Controls: Recenter Pin, Zoom In (+), Zoom Out (-) */}
        <div
          data-map-control="true"
          className="absolute bottom-7 right-3.5 z-[450] flex flex-col rounded-[6px] border border-[#101f3b]/15 bg-white shadow-[0_6px_18px_rgba(16,31,59,0.22)] overflow-hidden"
        >
          <button
            type="button"
            onClick={handleRecenter}
            aria-label="Center map on Lumiere Security office"
            title="Center on Lumiere Security"
            className="flex h-9 w-9 items-center justify-center border-b border-[#dce1e9] text-[#101f3b] hover:bg-[#f5f6f8] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#101f3b]"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
              <path
                fillRule="evenodd"
                d="M10 2a5.5 5.5 0 00-5.5 5.5c0 4.02 5.5 10.5 5.5 10.5s5.5-6.48 5.5-10.5A5.5 5.5 0 0010 2zm0 7.5a2 2 0 110-4 2 2 0 010 4z"
                clipRule="evenodd"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoom >= MAX_ZOOM}
            aria-label="Zoom in"
            title="Zoom in"
            className="flex h-9 w-9 items-center justify-center border-b border-[#dce1e9] text-[18px] font-bold leading-none text-[#101f3b] hover:bg-[#f5f6f8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#101f3b]"
          >
            +
          </button>

          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Zoom out"
            title="Zoom out"
            className="flex h-9 w-9 items-center justify-center text-[18px] font-bold leading-none text-[#101f3b] hover:bg-[#f5f6f8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#101f3b]"
          >
            −
          </button>
        </div>
      </div>
    </div>
  );
}
