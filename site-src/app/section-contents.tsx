'use client';

import { useEffect, useRef, useState } from 'react';

const sections = [
  ['about', 'About'], ['swimming', 'Competitive swimming'], ['education', 'Education'],
  ['research', 'Research'], ['publications', 'Publications'],
  ['recognition', 'Honors & service'], ['skills', 'Skills'], ['brain', 'Interactive brain'],
];

export default function SectionContents() {
  const [current, setCurrent] = useState(sections[0][0]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const chapters = sections.map(([id]) => document.getElementById(id));
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = (toggle.current?.offsetHeight || 0) + 42;
      const latest = chapters.filter(el => el && el.getBoundingClientRect().top <= marker).at(-1);
      const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
      setCurrent(atEnd ? sections[sections.length - 1][0] : latest?.id || sections[0][0]);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    for (const chapter of chapters) if (chapter) observer.observe(chapter);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    setReady(true);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  return <nav className="section-contents" aria-label="On this page" ref={nav}
    data-ready={ready} data-open={open} onKeyDown={event => {
      if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); }
    }}>
    <p className="contents-label">On this page</p>
    <button className="contents-toggle" ref={toggle} type="button" aria-expanded={open}
      aria-controls="section-links" onClick={() => setOpen(!open)}>
      <span>On this page</span><span className="current-section">{sections.find(([id]) => id === current)?.[1]}</span>
      <span className="contents-chevron" aria-hidden="true" />
    </button>
    <ul id="section-links">{sections.map(([id, label]) => <li key={id}>
      <a href={'#' + id} aria-current={id === current ? 'location' : undefined}
        onClick={() => { setCurrent(id); setOpen(false); }}>{label}</a>
    </li>)}</ul>
  </nav>;
}
