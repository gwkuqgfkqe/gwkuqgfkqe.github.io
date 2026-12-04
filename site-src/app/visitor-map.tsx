'use client';

import { useEffect, useState } from 'react';
import locations from './visitor-locations.json';
import { siteOrigin } from './site-config';

const domain = new URL(siteOrigin()).hostname;
const service = 'https://feed-pulse.com';
const siteId = 'e94ddce5-3dc7-42f8-84d9-68e786db46d8';
const countryLocations: Record<string, number[]> = locations;
const pixelsPerDegree = 87.85352858672623 * Math.PI / 180;

type Country = { country_code: string; country_name: string; count: number };
type Stats = { domain: string; total_visits: number; since?: string; countries: Country[] };

let registration: Promise<unknown> | undefined;

function recordHomepageVisit() {
  if (window.location.hostname !== domain || registration) return registration;

  let sessionId = crypto.randomUUID();
  try {
    const key = 'visitor-map-session';
    sessionId = sessionStorage.getItem(key) || sessionId;
    sessionStorage.setItem(key, sessionId);
  } catch {
    // The map also works when browser storage is disabled.
  }
  registration = fetch(service + '/api/track/' + siteId, {
    method: 'POST',
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ host: domain, landing_page: '/', title: document.title,
      referrer: document.referrer ? new URL(document.referrer).origin : 'direct', session_id: sessionId }),
    signal: AbortSignal.timeout(6000),
  }).catch(() => {});
  return registration;
}

function describe(stats: Stats) {
  const count = stats.countries.length;
  // FeedPulse returns the start of its reporting window, even for a newly added site.
  const since = stats.since && new Date(Math.max(Date.parse(stats.since), Date.UTC(2026, 11, 4)));
  const period = since && Number.isFinite(since.getTime())
    ? ' since ' + since.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
    : '';
  return `${stats.total_visits.toLocaleString('en-US')} recorded visits · ${count} ${count === 1 ? 'country' : 'countries'}${period}`;
}

export default function VisitorMap() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const [selected, setSelected] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        await recordHomepageVisit();
        if (controller.signal.aborted) return;
        const response = await fetch(service + '/api/public/site/' + domain, {
          cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer',
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]),
        });
        if (!response.ok) throw new Error('Visitor statistics unavailable');
        const result: Stats = await response.json();
        if (result.domain !== domain || !Number.isFinite(result.total_visits) || !Array.isArray(result.countries)) {
          throw new Error('Invalid visitor statistics');
        }
        if (!controller.signal.aborted) setStats(result);
      } catch {
        if (!controller.signal.aborted) setUnavailable(true);
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  return <section id="visitors" aria-labelledby="visitor-heading" className="visitor-map">
    <h2 id="visitor-heading">Visitors around the world</h2>
    <div className="visitor-map-visual">
      <img src="/maps/visitor-world.svg" alt="" width="560" height="280" loading="lazy" />
      <svg viewBox="0 0 560 280" aria-label="Visitor countries">
        {stats?.countries.map(country => {
          const point = countryLocations[country.country_code];
          if (!point) return null;
          const label = `${country.country_name || country.country_code}: ${country.count.toLocaleString('en-US')} ${country.count === 1 ? 'visit' : 'visits'}`;
          return <circle key={country.country_code}
            cx={280 + point[0] * pixelsPerDegree} cy={135.127933 - point[1] * pixelsPerDegree}
            r={Math.min(6, 2.7 + Math.sqrt(country.count) * 0.7)}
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
    <a className="visitor-map-credit" href={service + '/site/' + domain + '/traffic'}
      target="_blank" rel="noopener noreferrer">via FeedPulse</a>
  </section>;
}
