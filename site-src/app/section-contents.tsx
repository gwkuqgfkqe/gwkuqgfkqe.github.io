'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

const sections = [
  ['about', 'About'], ['swimming', 'Swimming'], ['education', 'Education'],
  ['research', 'Research'], ['publications', 'Publications'],
  ['recognition', 'Honors & service'], ['skills', 'Skills'],
];

export default function SectionContents({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState('about');
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const chapters = sections.map(([id]) => document.getElementById(id)!);
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = (toggle.current?.offsetHeight || 0) + 55;
      const latest = chapters.filter(el => el.getBoundingClientRect().top <= marker).at(-1);
      const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
      const target = document.getElementById(location.hash.slice(1));
      const requested = target?.closest<HTMLElement>('.chapter, #swimming, #about');
      if (atEnd && requested && requested.getBoundingClientRect().top >= 0) {
        setCurrent(requested.id);
      } else {
        setCurrent(atEnd ? 'skills' : latest?.id || 'about');
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    chapters.forEach(chapter => observer.observe(chapter));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);

  return <div className="page-rail">
    {children}
    <nav className="section-contents" aria-label="On this page" ref={nav}
      data-open={open}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); }
      }}
      onClick={event => {
        if (event.target instanceof Element && event.target.closest('a')) setOpen(false);
      }}>
      <div className="mobile-shortcuts">
        <a href="#research" aria-current={current === 'research' ? 'location' : undefined}>Research</a>
        <a href="#publications" aria-current={current === 'publications' ? 'location' : undefined}>Publications</a>
        <a href="/cv/">CV</a>
        <button className="contents-toggle" ref={toggle} type="button" aria-expanded={open}
          aria-controls="section-links" onClick={() => setOpen(!open)}>
          More <ChevronDown size={15} aria-hidden="true" />
        </button>
      </div>
      <ul id="section-links">{sections.map(([id, label]) => <li key={id}>
        <a href={'#' + id} aria-current={id === current ? 'location' : undefined}>{label}</a>
      </li>)}
        <li className="nav-cv"><a href="/Zonghan_Du_CV.pdf">CV (PDF)</a></li>
      </ul>
    </nav>
  </div>;
}
