import { profile } from '../content';
import { pageMetadata } from '../metadata';

export const metadata = pageMetadata(
  'Privacy | Zonghan Du',
  'How this site counts homepage visits, estimates network locations, and honors your privacy settings.',
  '/privacy/',
);

export default function PrivacyPage() {
  return <main id="main" className="reading-page privacy-page">
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a><span>/</span><span aria-current="page">Privacy</span>
    </nav>
    <h1>Privacy</h1>
    <p className="detail-lead">Only the site owner can see visitor statistics. To skip the location lookup and visit count, enable Global Privacy Control or Do Not Track in your browser.</p>
    <h2 id="visitor-map">How visits are counted</h2>
    <p>Each time the homepage loads, your browser asks <a href="https://www.geojs.io/">GeoJS</a> for an estimate based on your public IP address. The browser sends selected location and network estimates and a random, single-use request ID to a counter hosted on Cloudflare. The counter can also use Cloudflare’s network estimates and matches place names against <a href="https://www.geonames.org/">GeoNames</a>. <a href="/credits/visitor-map.txt">Map credits</a>.</p>
    <p>The estimates may describe a VPN, mobile network, campus gateway or proxy. They cannot establish a visitor’s identity, street address or institutional affiliation. The site does not request GPS access or set a visitor tracking cookie.</p>
    <h2>What the counter stores</h2>
    <p>The private dashboard shows the last 90 days of individual visits recorded since the upgrade. Each entry includes the server receipt time and, when available, the estimated city, region, country, postal area, time zone, coordinates rounded to one decimal place, estimated accuracy radius, network operator and autonomous system number (ASN).</p>
    <p>On each new count, the counter removes entries older than 90 days and separate duplicate-prevention IDs older than about a day. It keeps aggregate place counts and the first recorded date. Its database does not store raw IP addresses, persistent visitor identifiers or referring URLs.</p>
    <h2>Hosting and contact</h2>
    <p>Hosting and lookup providers process IP addresses and may keep their own request logs. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub General Privacy Statement</a> and <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s Privacy Policy</a>.</p>
    <p>For questions, email <a href={'mailto:' + profile.email}>{profile.email}</a>.</p>
  </main>;
}
