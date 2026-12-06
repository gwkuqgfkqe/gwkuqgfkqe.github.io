'use client';

import { useEffect } from 'react';
import { siteOrigin } from './site-config';

const domain = new URL(siteOrigin()).hostname;
const endpoint = 'https://zonghan-du-visitor-map.presentddd.chatgpt.site/v1/map';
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

export default function VisitorCounter() {
  useEffect(() => {
    const preferences = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (window.location.hostname === domain && navigator.doNotTrack !== '1' && !preferences.globalPrivacyControl) {
      void recordVisit().catch(() => {});
    }
  }, []);
  return null;
}
