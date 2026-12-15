'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Download } from 'lucide-react';

const pdf = '/Zonghan_Du_CV.pdf';

export default function CvViewer({ children }: { children: ReactNode }) {
  const [canEmbed, setCanEmbed] = useState(false);
  const [useText, setUseText] = useState(false);
  const preview = canEmbed && !useText;

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 760px)');
    const check = () => setCanEmbed(desktop.matches && navigator.pdfViewerEnabled === true);
    check();
    desktop.addEventListener('change', check);
    return () => desktop.removeEventListener('change', check);
  }, []);

  return <>
    <div className="cv-actions">
      <a className="primary-link" href={pdf} download><Download size={16} aria-hidden="true" />Download PDF</a>
      <a href={pdf}>Open PDF</a>
      {canEmbed && <button type="button" onClick={() => setUseText(!useText)}>
        {preview ? 'Text overview' : 'Preview PDF'}
      </button>}
    </div>
    {preview && <object className="cv-viewer" type="application/pdf" data={pdf} aria-label="Curriculum vitae in PDF format">
      <a href={pdf}>Read the CV as a PDF</a>
    </object>}
    <div className={preview ? 'cv-print-only' : undefined}>{children}</div>
  </>;
}
