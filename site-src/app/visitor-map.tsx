'use client';

import { useEffect, useState } from 'react';
import { siteOrigin } from './site-config';

const domain = new URL(siteOrigin()).hostname;
const endpoint = 'https://zonghan-du-visitor-map.presentddd.chatgpt.site/v1/map';
const pixelsPerDegree = 87.85352858672623 * Math.PI / 180;

type Place = {
  key: string; country: string; kind: 'city' | 'region' | 'country' | 'unknown';
  label: string; lon: number | null; lat: number | null; visits: number;
};
type Stats = { total: number; since: string | null; places: Place[] };
type Hint = { country?: string; region?: string; city?: string; lat?: number; lon?: number };

function roundedCoordinate(value: unknown, limit: number) {
  if (typeof value !== 'string' && typeof value !== 'number') return undefined;
  if (String(value).trim() === '') return undefined;
  const n = Number(value);
  return Number.isFinite(n) && Math.abs(n) <= limit ? Math.round(n * 10) / 10 : undefined;
}

async function locationHint(): Promise<Hint> {
  try {
    const response = await fetch('https://get.geojs.io/v1/ip/geo.json', {
      credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return {};
    const geo = await response.json();
    if (typeof geo.country_code !== 'string' || !/^[A-Z]{2}$/.test(geo.country_code)) return {};
    return {
      country: geo.country_code,
      city: typeof geo.city === 'string' ? geo.city.slice(0, 140) : undefined,
      region: typeof geo.region === 'string' ? geo.region.slice(0, 140) : undefined,
      lon: roundedCoordinate(geo.longitude, 180), lat: roundedCoordinate(geo.latitude, 90),
    };
  } catch { return {}; }
}

const options: RequestInit = { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' };
let visit: Promise<Response> | undefined;

function recordVisit() {
  if (!visit) {
    visit = locationHint().then(hint => fetch(endpoint, {
      ...options, method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({ id: crypto.randomUUID(), ...hint }), signal: AbortSignal.timeout(10000),
    }));
  }
  return visit;
}

async function loadStats(): Promise<Stats> {
  const preferences = navigator as Navigator & { globalPrivacyControl?: boolean };
  const count = window.location.hostname === domain && navigator.doNotTrack !== '1' && !preferences.globalPrivacyControl;
  let response: Response | undefined;
  if (count) {
    try { response = (await recordVisit()).clone(); } catch { /* Read totals even if recording failed. */ }
  }
  if (!response?.ok) response = await fetch(endpoint, {...options, signal: AbortSignal.timeout(10000)});
  if (!response.ok) throw new Error('Visitor statistics unavailable');
  const stats: Stats = await response.json();
  if (!Array.isArray(stats.places) || !Number.isSafeInteger(stats.total)) throw new Error('Invalid visitor statistics');
  return stats;
}

function describe(stats: Stats) {
  const countries = new Set(stats.places.map(p => p.country).filter(Boolean)).size;
  const since = stats.since ? new Date(stats.since + 'T00:00:00Z') : null;
  const period = since && Number.isFinite(since.getTime())
    ? ' since ' + since.toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric', timeZone:'UTC'}) : '';
  return `${stats.total.toLocaleString('en-US')} recorded ${stats.total === 1 ? 'visit' : 'visits'} · ${countries} ${countries === 1 ? 'country' : 'countries'}${period}`;
}

function placeLabel(place: Place) {
  const scope = place.kind === 'region' ? ' (region only)' : place.kind === 'country' ? ' (country only)' : '';
  return `${place.label}${scope}: ${place.visits.toLocaleString('en-US')} ${place.visits === 1 ? 'visit' : 'visits'}`;
}

export default function VisitorMap() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const [selected, setSelected] = useState('');

  useEffect(() => {
    let active = true;
    loadStats().then(result => { if (active) setStats(result); })
      .catch(() => { if (active) setUnavailable(true); });
    return () => { active = false; };
  }, []);

  return <section id="visitors" aria-labelledby="visitor-heading" className="visitor-map">
    <h2 id="visitor-heading">Visitors around the world</h2>
    <div className="visitor-map-visual">
      <img src="/maps/visitor-world.svg" alt="" width="560" height="280" loading="lazy" />
      <svg viewBox="0 0 560 280" aria-label="Approximate visitor locations">
        {stats?.places.map(place => {
          if (place.lon === null || place.lat === null) return null;
          const label = placeLabel(place);
          return <circle key={place.key}
            cx={280 + place.lon * pixelsPerDegree} cy={135.127933 - place.lat * pixelsPerDegree}
            r={Math.min(6, 2.7 + Math.sqrt(place.visits) * 0.7)}
            tabIndex={0} aria-label={label} onFocus={() => setSelected(label)}
            onClick={() => setSelected(label)} onBlur={() => setSelected('')}
            onKeyDown={e => { if (e.key === 'Escape') setSelected(''); }}>
            <title>{label}</title>
          </circle>;
        })}
      </svg>
      {selected && <span className="visitor-map-tooltip" role="status">{selected}</span>}
    </div>
    <p className="visitor-map-summary" aria-live="polite">
      {stats ? describe(stats) : unavailable ? 'Visit counts are temporarily unavailable.' : 'Loading visit counts…'}
    </p>
    {stats && stats.places.length > 0 && <details className="visitor-map-locations">
      <summary>View locations</summary>
      <ul>{stats.places.map(place => <li key={place.key}>{placeLabel(place)}</li>)}</ul>
    </details>}
    <a className="visitor-map-credit" href="/privacy/#visitor-map">About this map</a>
  </section>;
}
