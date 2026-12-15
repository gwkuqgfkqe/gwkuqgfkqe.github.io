'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [message, setMessage] = useState('');
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(''), 3000);
    return () => window.clearTimeout(timer);
  }, [message]);

  async function copy(event: React.MouseEvent<HTMLButtonElement>) {
    const citation = event.currentTarget.previousElementSibling;
    try {
      await navigator.clipboard.writeText(text);
      setMessage('Copied');
    } catch {
      if (citation) window.getSelection()?.selectAllChildren(citation);
      setMessage('Copy the selected citation manually.');
    }
  }
  return <button type="button" className="copy-link" onClick={copy}>
    {message === 'Copied' ? <Check size={14} /> : <Copy size={14} />}
    <span aria-live="polite">{message || label}</span>
  </button>;
}

const navLinks = [['Education', '/#education'], ['Research', '/#research'], ['Publications', '/#publications'], ['CV', '/cv/']];

export function SiteHeader() {
  const isHome = usePathname() === '/';
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); menu.current?.focus(); }
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    window.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      window.removeEventListener('keydown', escape);
    };
  }, [open]);

  return <>
    <a className="skip-link" href={isHome ? '#about' : '#main'}>Skip to content</a>
    {!isHome && <header className="site-header" ref={header}><div className="header-inner">
      <a className="wordmark" href="/">Zonghan Du</a>
      <button ref={menu} className="menu-toggle" type="button" aria-controls="main-nav"
        aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}
        onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button>
      <nav id="main-nav" className={open ? 'open' : ''} aria-label="Main navigation">
        {navLinks.map(([name, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
    </div></header>}
  </>;
}

export function SiteFooter() {
  return <footer className="site-footer" id="contact">
    <span>© 2026 Zonghan Du · Providence, RI</span>
    <a href="mailto:zonghan_du@brown.edu">zonghan_du@brown.edu</a>
    <a href="/privacy/">Privacy</a>
    <a href="https://jonbarron.info/">Layout inspired by Jon Barron</a>
  </footer>;
}
