import { profile } from '../content';
import { pageMetadata } from '../metadata';

export const metadata = pageMetadata(
  'Privacy | Zonghan Du',
  'How this site estimates visit locations, limits access to counts, and honors your privacy settings.',
  '/privacy/',
);

export default function PrivacyPage() {
  return <main id="main" className="reading-page privacy-page">
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a><span>/</span><span aria-current="page">Privacy</span>
    </nav>
    <h1>Privacy</h1>
    <p className="detail-lead">Only the site owner can see the visitor map and aggregated counts. You can skip the location lookup and visit count by enabling Global Privacy Control or Do Not Track in your browser.</p>
    <h2 id="visitor-map">How visits are counted</h2>
    <p>When you open the homepage, your browser contacts <a href="https://www.geojs.io/">GeoJS</a> to estimate your city or region from your public IP address. A VPN or mobile network may place you in a different city.</p>
    <p>The homepage sends the estimated location, coordinates rounded to one decimal place, and a random request ID to the map service. The service uses <a href="https://www.geonames.org/">GeoNames</a> to count visits by city, region or country. <a href="/credits/visitor-map.txt">Map credits</a>.</p>
    <h2>What the map service stores</h2>
    <p>The map database stores aggregate counts. It briefly keeps request IDs separately to avoid counting a visit twice. It does not store IP addresses, browser identifiers or referring pages.</p>
    <h2>Hosting and contact</h2>
    <p>GitHub Pages hosts this site. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub General Privacy Statement</a> for information about hosting logs.</p>
    <p>For questions, email <a href={'mailto:' + profile.email}>{profile.email}</a>.</p>
  </main>;
}
