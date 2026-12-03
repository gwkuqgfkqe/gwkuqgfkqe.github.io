'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export default function ResearchDetails({ children }: { children: ReactNode }) {
  const list = useRef<HTMLDivElement>(null);
  const [allOpen, setAllOpen] = useState(false);

  function toggleAll() {
    list.current?.querySelectorAll('details').forEach(detail => { detail.open = !allOpen; });
    setAllOpen(!allOpen);
  }

  useEffect(() => {
    const container = list.current;
    if (!container) return;
    const syncToggle = () => setAllOpen(container.querySelector('details:not([open])') === null);
    container.addEventListener('toggle', syncToggle, true);
    return () => container.removeEventListener('toggle', syncToggle, true);
  }, []);

  return <>
    <header className="chapter-heading research-heading">
      <h2>Research</h2>
      <button type="button" onClick={toggleAll} aria-controls="research-projects">
        {allOpen ? 'Collapse all projects' : 'Expand all projects'}
      </button>
    </header>
    <div id="research-projects" ref={list}>{children}</div>
  </>;
}
