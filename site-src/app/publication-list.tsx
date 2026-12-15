'use client';

import { useState } from 'react';
import type { publications as publicationRecords } from './content';
import { ResourceLinks } from './resource-links';
import { CopyButton } from './shared';

type Paper = typeof publicationRecords[number];
const categories = [
  ['Published & accepted', 'Published & accepted'],
  ['Preprints', 'Preprints & manuscripts under review'],
  ['In preparation', 'Manuscripts in preparation'],
  ['Posters', 'Conference presentations & posters'],
];

function bibtex(paper: Paper) {
  const type = paper.group === 'Published & accepted' ? 'inproceedings' : paper.group === 'Preprints' ? 'misc' : 'unpublished';
  const publicLink = paper.links.find(link => ['Preprint', 'Paper', 'Chapter', 'Abstract'].includes(link.label));
  const fields = [['title', '{' + paper.title + '}'], ['author', paper.authors.join(' and ')]];
  if (paper.year) fields.push(['year', String(paper.year)]);
  fields.push([type === 'inproceedings' ? 'booktitle' : 'note', paper.venue]);
  if (paper.month) fields.push(['month', paper.month]);
  if (paper.pages) fields.push(['pages', paper.pages.replace('–', '--')]);
  if (paper.publisher) fields.push(['publisher', paper.publisher]);
  if (paper.doi) fields.push(['doi', paper.doi]);
  if (publicLink) fields.push(['url', publicLink.href]);
  return '@' + type + '{' + paper.id + (paper.year || '') + ',\n' +
    fields.map(([key, value]) => '  ' + key + ' = {' + value + '}').join(',\n') + '\n}';
}

function PaperEntry({ paper }: { paper: Paper }) {
  const projectUrl = paper.project ? '/research/' + paper.project + '/' : undefined;
  const titleUrl = paper.links.find(link => ['Paper', 'Preprint', 'Chapter', 'Abstract'].includes(link.label))?.href || projectUrl;
  const citation = bibtex(paper);
  const venueLine = [paper.venue, paper.month, paper.pages && 'pp. ' + paper.pages, paper.publisher].filter(Boolean).join(' · ');
  return <article className="paper" id={'paper-' + paper.id}>
    <span className="paper-year">{paper.year}</span>
    <div>
      <h4>{titleUrl ? <a href={titleUrl}>{paper.title}</a> : paper.title}</h4>
      <p className="authors">{paper.authors.map((name, i) => <span key={name}>
        {i > 0 && ', '}{name === 'Du, Z.' ? <strong>{name}</strong> : name}
      </span>)}</p>
      <p className="paper-venue">{venueLine}</p>
      <div className="paper-links">
        <ResourceLinks paper={paper} />
        {projectUrl && <a href={projectUrl} aria-label={'Research details for ' + paper.title}>Research details</a>}
        <details>
          <summary>BibTeX<span className="sr-only"> for {paper.title}</span></summary>
          <div className="citation"><pre>{citation}</pre><CopyButton label="Copy citation" text={citation} /></div>
        </details>
      </div>
    </div>
  </article>;
}

export default function PublicationList({ publications }: { publications: Paper[] }) {
  const [group, setGroup] = useState('All');
  const [year, setYear] = useState('');
  const years = [...new Set(publications.map(p => p.year).filter((y): y is number => y !== null))].sort((a, b) => b - a);
  const filtered = publications.filter(paper =>
    (group === 'All' || paper.group === group) && (!year || String(paper.year) === year));

  function selectGroup(value: string) {
    setGroup(value);
    if (value === 'In preparation') setYear('');
  }

  return <>
    <div className="pub-controls">
      <div className="pub-tabs" role="group" aria-label="Publication type">
        {['All', ...categories.map(([key]) => key)].map(item => <button type="button" key={item} aria-pressed={item === group}
          onClick={() => selectGroup(item)}>{item}</button>)}
      </div>
      <select className="type-select" aria-label="Publication type" value={group} onChange={e => selectGroup(e.target.value)}>
        <option value="All">All types</option>
        {categories.map(([key]) => <option key={key}>{key}</option>)}
      </select>
      <select aria-label="Publication year" value={year} disabled={group === 'In preparation'} onChange={e => setYear(e.target.value)}>
        <option value="">All years</option>{years.map(y => <option key={y}>{y}</option>)}
      </select>
    </div>
    <p className={filtered.length ? 'sr-only' : 'no-papers'} role="status">
      {filtered.length ? filtered.length + ' matching entries' : 'No entries for this year and publication type.'}
    </p>
    {!filtered.length && <button type="button" className="clear-filter" onClick={() => setYear('')}>Show all years</button>}
    {categories.map(([key, heading]) => {
      const papers = filtered.filter(p => p.group === key);
      return papers.length > 0 && <section className="paper-group" key={key}>
        <h3 className="group-title">{heading}</h3>
        {papers.map(paper => <PaperEntry key={paper.id} paper={paper} />)}
      </section>;
    })}
  </>;
}
