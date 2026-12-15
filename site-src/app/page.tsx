import Portfolio from './portfolio';
import { profile } from './content';
import { pageMetadata } from './metadata';
import { siteOrigin } from './site-config';

export const metadata = pageMetadata(
  'Zonghan Du | Neural Engineering',
  'Zonghan Du studies brain–computer interfaces, cross-session neural decoding at BrainGate, and decision-making at Massachusetts General Hospital.',
  '/',
);

export default function Home() {
  const details = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: siteOrigin() + '/',
    mainEntity: {
      '@type': 'Person',
      name: profile.name,
      url: siteOrigin() + '/',
      image: siteOrigin() + '/zonghan-du.webp',
      email: 'mailto:' + profile.email,
      sameAs: [profile.github, profile.linkedin, profile.brainGate],
      affiliation: ['Brown University', 'BrainGate', 'Massachusetts General Hospital']
        .map(name => ({ '@type': 'Organization', name })),
    },
  };
  return <>
    <Portfolio />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(details).replace(/</g, '\\u003c') }} />
  </>;
}
