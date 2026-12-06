import type { Metadata } from 'next';
import { profile } from '../content';

export const metadata: Metadata = {
  alternates: { canonical: '/privacy/' },
  title: 'Privacy | Zonghan Du',
  description: 'Privacy information for this academic website.',
};

export default function PrivacyPage() {
  return (
    <main id="main" className="reading-page privacy-page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a href="/">Home</a><span>/</span><span aria-current="page">Privacy</span>
      </nav>
      <h1>Privacy</h1>
      <h2 id="visitor-map">Visitor map</h2>
      <p>When you open the homepage, your browser contacts <a href="https://www.geojs.io/">GeoJS</a> to estimate a city or region from your network’s public IP address. The homepage sends the estimated place, coarse coordinates and a random per-page request ID to the map service. The service matches the estimate against <a href="https://www.geonames.org/">GeoNames</a> and counts visits by city, region or country. VPNs and mobile networks can place a visit in a different city.</p>
      <p>Only the site owner can view the aggregated counts and map. Its database stores those counts and briefly retains request IDs separately to prevent duplicate counts. It does not store visitor IP addresses, browser identifiers or referring pages. With Global Privacy Control or Do Not Track enabled, the homepage skips the location lookup and visit count. <a href="/credits/visitor-map.txt">Map credits</a>.</p>
      <p>GitHub Pages hosts this site. For information about hosting logs, see the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub General Privacy Statement</a>.</p>
      <p>Questions can be sent to <a href={'mailto:' + profile.email}>{profile.email}</a>.</p>
    </main>
  );
}
