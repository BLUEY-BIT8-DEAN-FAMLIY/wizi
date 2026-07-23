/**
 * Projection between the WIZI simulation's fictional 1000×1000 city space and
 * real geographic coordinates. This lets a single simulation drive BOTH the
 * SVG map and a real MapLibre map — the route, vehicle, POIs and reports stay
 * the single source of truth; the live map is just another renderer.
 */

import { Pt } from './navsim';

// The live map (MapLibre + free CARTO/OpenStreetMap tiles) needs NO API key,
// so it is always available. This flag stays for future opt-out/testing.
export const hasLiveMap = true;

// Bounding box around central San Francisco (west, south, east, north).
const BBOX = { west: -122.456, south: 37.745, east: -122.39, north: 37.806 };

export const CITY_CENTER: [number, number] = [
  (BBOX.west + BBOX.east) / 2,
  (BBOX.south + BBOX.north) / 2,
];

/** Map a simulation point (0..1000) to [lng, lat]. y grows downward = south. */
export function simToLngLat(p: Pt): [number, number] {
  const lng = BBOX.west + (p.x / 1000) * (BBOX.east - BBOX.west);
  const lat = BBOX.north - (p.y / 1000) * (BBOX.north - BBOX.south);
  return [lng, lat];
}

/** Convert a whole list of sim points to a GeoJSON LineString coordinate array. */
export function simPathToLngLat(points: Pt[]): [number, number][] {
  return points.map(simToLngLat);
}
