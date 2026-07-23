'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from 'react';
import 'maplibre-gl/dist/maplibre-gl.css';
import { CATEGORY_META, Poi, Pt, REPORT_META, Report, Route } from '@/lib/navsim';
import { CITY_CENTER, simPathToLngLat, simToLngLat } from '@/lib/project';

interface Props {
  route: Route | null;
  vehicle: { pos: Pt; heading: number } | null;
  destination: Poi | null;
  pois: Poi[];
  reports: Report[];
  navigating: boolean;
  onPickPoi?: (poi: Poi) => void;
  /** Called if the map fails to load so the parent can fall back to the SVG map. */
  onError?: () => void;
}

const ROUTE_FC = (coords: [number, number][]) => ({
  type: 'FeatureCollection' as const,
  features: coords.length
    ? [{ type: 'Feature' as const, properties: {}, geometry: { type: 'LineString' as const, coordinates: coords } }]
    : [],
});

/**
 * WIZI live map — MapLibre GL JS with free CARTO "dark matter" raster tiles.
 * NO API KEY, no sign-up, no token: the tiles are keyless and the dark palette
 * matches the WIZI theme out of the box. The simulation stays the single
 * source of truth via the sim→lng/lat projection, so the same routing /
 * vehicle / report state drives both this map and the SVG fallback.
 */
const KEYLESS_DARK_STYLE = {
  version: 8 as const,
  sources: {
    'carto-dark': {
      type: 'raster' as const,
      tiles: [
        'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
        'https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
        'https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
        'https://d.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
      ],
      tileSize: 256,
      attribution: '© OpenStreetMap contributors © CARTO',
    },
  },
  layers: [{ id: 'carto-dark', type: 'raster' as const, source: 'carto-dark' }],
};

export function LiveMap({
  route,
  vehicle,
  destination,
  pois,
  reports,
  navigating,
  onPickPoi,
  onError,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const loadedRef = useRef(false);
  const vehicleElRef = useRef<HTMLDivElement | null>(null);
  const vehicleMarkerRef = useRef<any>(null);
  const destMarkerRef = useRef<any>(null);
  const poiMarkersRef = useRef<any[]>([]);
  const reportMarkersRef = useRef<any[]>([]);

  // --- init (once) ---
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!containerRef.current || mapRef.current) return;
      try {
        const maplibregl = (await import('maplibre-gl')).default;
        const map = new maplibregl.Map({
          container: containerRef.current,
          style: KEYLESS_DARK_STYLE as any,
          center: CITY_CENTER,
          zoom: 13,
          attributionControl: false,
        });
        mapRef.current = map;

        map.on('error', () => {
          /* tile hiccups are non-fatal; keep the map up */
        });

        map.on('load', () => {
          if (cancelled) return;
          loadedRef.current = true;

          map.addSource('wizi-route', { type: 'geojson', data: ROUTE_FC([]) as any });
          map.addLayer({
            id: 'wizi-route-glow',
            type: 'line',
            source: 'wizi-route',
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: { 'line-color': '#00E0FF', 'line-width': 20, 'line-opacity': 0.18, 'line-blur': 6 },
          });
          map.addLayer({
            id: 'wizi-route-line',
            type: 'line',
            source: 'wizi-route',
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: { 'line-color': '#00E0FF', 'line-width': 6 },
          });

          syncAll();
        });
      } catch {
        onError?.();
      }
    })();

    return () => {
      cancelled = true;
      try {
        mapRef.current?.remove();
      } catch {
        /* ignore */
      }
      mapRef.current = null;
      loadedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --- marker helpers ---
  const makeEl = (html: string, size: number, onClick?: () => void) => {
    const el = document.createElement('div');
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.display = 'grid';
    el.style.placeItems = 'center';
    el.style.cursor = onClick ? 'pointer' : 'default';
    el.innerHTML = html;
    if (onClick) el.addEventListener('click', onClick);
    return el;
  };

  const syncPois = () => {
    const map = mapRef.current;
    if (!map) return;
    poiMarkersRef.current.forEach((m) => m.remove());
    poiMarkersRef.current = [];
    import('maplibre-gl').then(({ default: maplibregl }) => {
      pois
        .filter((p) => p.category !== 'home')
        .forEach((p) => {
          const meta = CATEGORY_META[p.category];
          const el = makeEl(
            `<div style="width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#05070C;border:2px solid ${meta.color};font-size:14px;box-shadow:0 0 16px ${meta.color}66">${meta.emoji}</div>`,
            30,
            () => onPickPoi?.(p)
          );
          const m = new maplibregl.Marker({ element: el }).setLngLat(simToLngLat(p)).addTo(map);
          poiMarkersRef.current.push(m);
        });
    });
  };

  const syncReports = () => {
    const map = mapRef.current;
    if (!map) return;
    reportMarkersRef.current.forEach((m) => m.remove());
    reportMarkersRef.current = [];
    import('maplibre-gl').then(({ default: maplibregl }) => {
      reports.forEach((r) => {
        const meta = REPORT_META[r.type];
        const el = makeEl(
          `<div style="width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#05070C;border:2px solid ${meta.color};font-size:15px;box-shadow:0 0 18px ${meta.color}88">${meta.emoji}</div>`,
          34
        );
        const m = new maplibregl.Marker({ element: el }).setLngLat(simToLngLat(r.pos)).addTo(map);
        reportMarkersRef.current.push(m);
      });
    });
  };

  const syncDest = () => {
    const map = mapRef.current;
    if (!map) return;
    if (destMarkerRef.current) {
      destMarkerRef.current.remove();
      destMarkerRef.current = null;
    }
    if (!destination) return;
    import('maplibre-gl').then(({ default: maplibregl }) => {
      const el = makeEl(
        `<div style="width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#05070C;border:2px solid #00E0FF;box-shadow:0 0 20px #00E0FF">🏁</div>`,
        34
      );
      destMarkerRef.current = new maplibregl.Marker({ element: el })
        .setLngLat(simToLngLat(destination))
        .addTo(map);
    });
  };

  const syncVehicle = () => {
    const map = mapRef.current;
    if (!map || !vehicle) return;
    import('maplibre-gl').then(({ default: maplibregl }) => {
      if (!vehicleMarkerRef.current) {
        const el = document.createElement('div');
        el.innerHTML = `<div style="filter:drop-shadow(0 0 10px #00E0FF)"><svg width="30" height="30" viewBox="-16 -16 32 32"><path d="M0 -14 L10 11 L0 5 L-10 11 Z" fill="#00E0FF" stroke="#05070C" stroke-width="2.5" stroke-linejoin="round"/></svg></div>`;
        vehicleElRef.current = el;
        vehicleMarkerRef.current = new maplibregl.Marker({ element: el })
          .setLngLat(simToLngLat(vehicle.pos))
          .addTo(map);
      } else {
        vehicleMarkerRef.current.setLngLat(simToLngLat(vehicle.pos));
      }
      const inner = vehicleElRef.current?.querySelector('div') as HTMLElement | null;
      if (inner) inner.style.transform = `rotate(${vehicle.heading}deg)`;
    });
  };

  const syncRoute = () => {
    const map = mapRef.current;
    if (!map || !loadedRef.current) return;
    const src = map.getSource('wizi-route');
    if (src) src.setData(ROUTE_FC(route ? simPathToLngLat(route.points) : []) as any);
  };

  const syncAll = () => {
    syncRoute();
    syncPois();
    syncReports();
    syncDest();
    syncVehicle();
  };

  // --- reactive syncs ---
  useEffect(() => {
    if (loadedRef.current) syncRoute();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route]);

  useEffect(() => {
    if (loadedRef.current) syncPois();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pois]);

  useEffect(() => {
    if (loadedRef.current) syncReports();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reports]);

  useEffect(() => {
    if (loadedRef.current) syncDest();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [destination]);

  useEffect(() => {
    if (!loadedRef.current) return;
    syncVehicle();
    const map = mapRef.current;
    if (navigating && vehicle && map) {
      map.easeTo({ center: simToLngLat(vehicle.pos), duration: 300 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vehicle, navigating]);

  return <div ref={containerRef} className="absolute inset-0 h-full w-full" />;
}
