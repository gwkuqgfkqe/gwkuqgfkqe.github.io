import type { Metadata } from 'next';

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const portrait = { url: '/zonghan-du.webp', width: 560, height: 560, alt: 'Zonghan Du' };
  return {
    title, description, alternates: { canonical: path },
    openGraph: { type: 'website', title, description, url: path, images: [portrait] },
    twitter: { card: 'summary', title, description, images: [portrait] },
  };
}
