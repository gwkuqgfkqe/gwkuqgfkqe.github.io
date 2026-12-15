import type { Metadata } from 'next';
import { SiteHeader, SiteFooter } from './shared';
import { siteOrigin } from './site-config';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  title: 'Zonghan Du | Neural Engineering',
  icons: { icon: '/favicon.svg' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <SiteHeader />
    {children}
    <SiteFooter />
  </body></html>;
}
