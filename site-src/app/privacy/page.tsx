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
      <p>The homepage uses <a href="https://feed-pulse.com/">FeedPulse</a> to show visit counts by country. When you open the homepage, your browser contacts FeedPulse, which receives your IP address and can use it to estimate your location. The request includes the homepage title and path, the referring site’s origin if available, and a random identifier kept in this tab’s session storage. The <a href="/credits/visitor-map.txt">map</a> shows approximate country locations.</p>
      <p>GitHub Pages hosts this site. For information about hosting logs, see the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub General Privacy Statement</a>.</p>
      <p>Questions can be sent to <a href={'mailto:' + profile.email}>{profile.email}</a>.</p>
    </main>
  );
}
