/**
 * WIZI navigation simulation engine.
 * ------------------------------------------------------------------
 * Pure, framework-agnostic geometry + routing for the in-browser WIZI app.
 * Kept separate from the UI so the map component only consumes a tiny API:
 * pick a destination → get a route → interpolate a moving vehicle along it.
 *
 * Everything works with zero external services. If you later wire live routing,
 * you can swap `buildRoute`/`searchPois` for API calls and the UI stays the same.
 */

export interface Pt {
  x: number;
  y: number;
}

export type PoiCategory =
  | 'home'
  | 'work'
  | 'gas'
  | 'ev'
  | 'parking'
  | 'food'
  | 'coffee'
  | 'shop'
  | 'transit'
  | 'landmark';

export interface Poi {
  id: string;
  name: string;
  category: PoiCategory;
  area: string;
  x: number;
  y: number;
}

export interface RouteStep {
  instruction: string;
  maneuver: 'depart' | 'left' | 'right' | 'straight' | 'arrive';
  distance: number;
  at: number;
}

export interface Route {
  points: Pt[];
  steps: RouteStep[];
  distance: number;
  duration: number;
  cum: number[];
}

export const METERS_PER_UNIT = 4.2;
const AVG_SPEED = 13.3;

export const HOME: Pt = { x: 500, y: 820 };

export const POIS: Poi[] = [
  { id: 'home', name: 'Home', category: 'home', area: 'Riverside', x: 500, y: 820 },
  { id: 'work', name: 'Work — Downtown HQ', category: 'work', area: 'Financial District', x: 470, y: 210 },
  { id: 'gas1', name: 'Helix Fuel', category: 'gas', area: 'Market St', x: 300, y: 470 },
  { id: 'gas2', name: 'Costco Gas', category: 'gas', area: 'South Bay', x: 760, y: 640 },
  { id: 'ev1', name: 'WIZI Supercharger', category: 'ev', area: 'Mission Bay', x: 690, y: 380 },
  { id: 'park1', name: 'Central Garage', category: 'parking', area: 'City Center', x: 520, y: 420 },
  { id: 'coffee1', name: 'Blue Bottle Coffee', category: 'coffee', area: 'SOMA', x: 380, y: 600 },
  { id: 'food1', name: 'Neon Noodle Bar', category: 'food', area: 'Chinatown', x: 640, y: 250 },
  { id: 'shop1', name: 'Westfield Mall', category: 'shop', area: 'Union Sq', x: 410, y: 330 },
  { id: 'transit1', name: 'Central Station', category: 'transit', area: 'Midtown', x: 560, y: 540 },
  { id: 'land1', name: 'Skyline Park', category: 'landmark', area: 'North Heights', x: 250, y: 200 },
  { id: 'land2', name: 'Bay Bridge', category: 'landmark', area: 'Embarcadero', x: 830, y: 300 },
];

export function searchPois(query: string): Poi[] {
  const q = query.trim().toLowerCase();
  if (!q) return POIS.filter((p) => p.category !== 'home');
  return POIS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.area.toLowerCase().includes(q) ||
      p.category.includes(q)
  );
}

function dist(a: Pt, b: Pt): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function buildRoute(from: Pt, to: Pt): Route {
  const midX = Math.round((from.x + to.x) / 2 / 40) * 40;
  const midY = Math.round((from.y + to.y) / 2 / 40) * 40;

  const raw: Pt[] = [
    { x: from.x, y: from.y },
    { x: from.x, y: midY },
    { x: midX, y: midY },
    { x: midX, y: to.y },
    { x: to.x, y: to.y },
  ];

  const points: Pt[] = raw.filter((p, i) => i === 0 || dist(p, raw[i - 1]) > 0.5);

  const cum: number[] = [0];
  for (let i = 1; i < points.length; i++) {
    cum[i] = cum[i - 1] + dist(points[i - 1], points[i]) * METERS_PER_UNIT;
  }
  const distance = cum[cum.length - 1];
  const duration = distance / AVG_SPEED;

  const steps: RouteStep[] = [];
  steps.push({
    instruction: 'Head out toward your route',
    maneuver: 'depart',
    distance: legMeters(points, cum, 0),
    at: 0,
  });

  for (let i = 1; i < points.length - 1; i++) {
    const turn = turnDirection(points[i - 1], points[i], points[i + 1]);
    const legDist = legMeters(points, cum, i);
    if (turn === 'straight') continue;
    steps.push({
      instruction: turn === 'left' ? 'Turn left' : 'Turn right',
      maneuver: turn,
      distance: legDist,
      at: cum[i],
    });
  }

  steps.push({ instruction: 'Arrive at your destination', maneuver: 'arrive', distance: 0, at: distance });

  return { points, steps, distance, duration, cum };
}

function legMeters(points: Pt[], cum: number[], i: number): number {
  if (i + 1 >= points.length) return 0;
  return cum[i + 1] - cum[i];
}

function turnDirection(a: Pt, b: Pt, c: Pt): 'left' | 'right' | 'straight' {
  const v1 = { x: b.x - a.x, y: b.y - a.y };
  const v2 = { x: c.x - b.x, y: c.y - b.y };
  const cross = v1.x * v2.y - v1.y * v2.x;
  if (Math.abs(cross) < 1) return 'straight';
  return cross > 0 ? 'right' : 'left';
}

export interface VehicleState {
  pos: Pt;
  heading: number;
  stepIndex: number;
  metersTraveled: number;
  metersRemaining: number;
  secondsRemaining: number;
  done: boolean;
}

export function sampleRoute(route: Route, metersTraveled: number): VehicleState {
  const total = route.distance;
  const m = Math.min(Math.max(metersTraveled, 0), total);

  let seg = 0;
  while (seg < route.cum.length - 2 && route.cum[seg + 1] < m) seg++;

  const segStart = route.cum[seg];
  const segEnd = route.cum[seg + 1] ?? segStart + 1;
  const segLen = Math.max(segEnd - segStart, 0.0001);
  const t = (m - segStart) / segLen;

  const a = route.points[seg];
  const b = route.points[seg + 1] ?? a;
  const pos = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
  const heading = headingDeg(a, b);

  let stepIndex = 0;
  for (let i = 0; i < route.steps.length; i++) {
    if (m >= route.steps[i].at - 0.001) stepIndex = i;
  }

  const remaining = total - m;
  return {
    pos,
    heading,
    stepIndex,
    metersTraveled: m,
    metersRemaining: remaining,
    secondsRemaining: remaining / AVG_SPEED,
    done: m >= total - 0.5,
  };
}

function headingDeg(a: Pt, b: Pt): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const deg = (Math.atan2(dx, -dy) * 180) / Math.PI;
  return (deg + 360) % 360;
}

export function fmtDistance(meters: number): string {
  if (meters < 1000) return `${Math.round(meters / 10) * 10} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

export function fmtDuration(seconds: number): string {
  const m = Math.round(seconds / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m`;
}

export function etaClock(seconds: number, now = new Date()): string {
  const d = new Date(now.getTime() + seconds * 1000);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// --- Community reports -------------------------------------------------------

export type ReportType = 'police' | 'accident' | 'traffic' | 'hazard' | 'camera' | 'closure';

export interface Report {
  id: string;
  type: ReportType;
  pos: Pt;
  createdAt: number;
}

export const REPORT_META: Record<ReportType, { label: string; color: string; emoji: string }> = {
  police: { label: 'Police', color: '#3D7BFF', emoji: '🛡️' },
  accident: { label: 'Accident', color: '#FF4E6B', emoji: '⚠️' },
  traffic: { label: 'Traffic', color: '#FFB020', emoji: '🚗' },
  hazard: { label: 'Hazard', color: '#FF6B3D', emoji: '❗' },
  camera: { label: 'Camera', color: '#7A5BFF', emoji: '📷' },
  closure: { label: 'Closure', color: '#FF2D55', emoji: '⛔' },
};

let reportSeq = 0;
export function makeReport(type: ReportType, pos: Pt, createdAt: number): Report {
  return { id: `rep_${reportSeq++}`, type, pos: { ...pos }, createdAt };
}

export const CATEGORY_META: Record<PoiCategory, { label: string; color: string; emoji: string }> = {
  home: { label: 'Home', color: '#00E0FF', emoji: '🏠' },
  work: { label: 'Work', color: '#5BC8FF', emoji: '💼' },
  gas: { label: 'Gas', color: '#FFB020', emoji: '⛽' },
  ev: { label: 'EV charger', color: '#1EE0A6', emoji: '⚡' },
  parking: { label: 'Parking', color: '#7A5BFF', emoji: '🅿️' },
  food: { label: 'Food', color: '#FF4E6B', emoji: '🍜' },
  coffee: { label: 'Coffee', color: '#FFB020', emoji: '☕' },
  shop: { label: 'Shopping', color: '#FF3DD0', emoji: '🛍️' },
  transit: { label: 'Transit', color: '#5BC8FF', emoji: '🚉' },
  landmark: { label: 'Landmark', color: '#A8B0CC', emoji: '📍' },
};
