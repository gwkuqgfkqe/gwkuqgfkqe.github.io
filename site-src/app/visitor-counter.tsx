'use client';

import { useEffect } from 'react';
import { siteOrigin } from './site-config';

const domain = new URL(siteOrigin()).hostname;
const endpoint = 'https://zonghan-du-visitor-map.presentddd.chatgpt.site/v1/map';
type Hint = {
  country?: string; region?: string; city?: string; lat?: number; lon?: number;
  timeZone?: string; radiusKm?: number; asn?: number; network?: string;
};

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
    // Send only the selected estimates. GeoJS also returns the IP address.
    return {
      timeZone: typeof geo.timezone === 'string' ? geo.timezone.slice(0, 64) : undefined,
      radiusKm: Number.isInteger(geo.accuracy) ? geo.accuracy : undefined,
      asn: Number.isInteger(geo.asn) && geo.asn !== 64512 ? geo.asn : undefined,
      network: typeof geo.organization_name === 'string' && geo.organization_name !== 'Unknown'
        ? geo.organization_name.slice(0, 120) : undefined,
      country: geo.country_code,
      city: typeof geo.city === 'string' ? geo.city.slice(0, 140) : undefined,
      region: typeof geo.region === 'string' ? geo.region.slice(0, 140) : undefined,
      lon: roundedCoordinate(geo.longitude, 180), lat: roundedCoordinate(geo.latitude, 90),
    };
  } catch { return {}; }
}

const options: RequestInit = { keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' };
let visit: Promise<Response> | undefined;

async function sendVisit(id: string, hint: Hint) {
  const post = (fields: Hint) => fetch(endpoint, {
    ...options, method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    body: JSON.stringify({ id, ...fields }), signal: AbortSignal.timeout(10000),
  });
  const response = await post(hint);
  // Older counter versions reject additional fields. Use the same request ID on retry.
  if (response.status === 400 || response.status === 413) {
    const { country, region, city, lon, lat } = hint;
    return post({ country, region, city, lon, lat });
  }
  return response;
}

function recordVisit() {
  if (!visit) {
    const id = crypto.randomUUID();
    // If a visitor navigates away during the lookup, let the server use its own estimate.
    const hint = new Promise<Hint>(resolve => {
      const leaving = () => resolve({});
      window.addEventListener('pagehide', leaving, { once: true });
      void locationHint().then(result => {
        window.removeEventListener('pagehide', leaving);
        resolve(result);
      });
    });
    visit = hint.then(value => sendVisit(id, value));
  }
  return visit;
}

export default function VisitorCounter() {
  useEffect(() => {
    const preferences = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (window.location.hostname === domain && navigator.doNotTrack !== '1' && !preferences.globalPrivacyControl) {
      void recordVisit().catch(() => {});
    }
  }, []);
  return null;
}
