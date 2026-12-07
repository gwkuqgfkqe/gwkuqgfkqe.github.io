'use client';

import { useState } from 'react';
import { publications } from './content';
import { CopyButton } from './shared';

type Paper = typeof publications[number];
const categories = [
  ['Published & accepted', 'Published & accepted'],
  ['Preprints', 'Preprints & manuscripts under review'],
  ['In preparation', 'Manuscripts in preparation'],
  ['Posters', 'Conference presentations & posters'],
];
const years = [...new Set(publications.map(p => p.year).filter((y): y is number => y !== null))].sort((a, b) => b - a);

function bibtex(paper: Paper) {
  const type = paper.group === 'Published & accepted' ? 'inproceedings' : paper.group === 'Preprints' ? 'misc' : 'unpublished';
  const publicLink = paper.links.find(link => ['Preprint', 'Paper', 'Chapter', 'Abstract'].includes(link.label));
  const fields = [['title', paper.title], ['author', paper.authors.join(' and ')]];
  if (paper.year) fields.push(['year', String(paper.year)]);
  fields.push([type === 'inproceedings' ? 'booktitle' : 'note', paper.venue]);
  if (paper.month) fields.push(['month', paper.month]);
  if (paper.pages) fields.push(['pages', paper.pages.replace('–', '--')]);
  if (paper.publisher) fields.push(['publisher', paper.publisher]);
  if (publicLink) fields.push(['url', publicLink.href]);
  return '@' + type + '{' + paper.id + (paper.year || '') + ',\n' +
    fields.map(([key, value]) => '  ' + key + ' = {' + value + '}').join(',\n') + '\n}';
}

function PaperEntry({ paper }: { paper: Paper }) {
  const projectUrl = paper.project ? '/research/' + paper.project + '/' : undefined;
  const titleUrl = paper.links.find(link => ['Paper', 'Preprint', 'Chapter', 'Abstract'].includes(link.label))?.href || projectUrl || paper.links[0]?.href;
  const citation = bibtex(paper);
  const venueLine = [paper.venue, paper.month, paper.pages && 'pp. ' + paper.pages, paper.publisher].filter(Boolean).join(' · ');
  return <article className="paper">
    <span className="paper-year">{paper.year}</span>
    <div><h4>{titleUrl ? <a href={titleUrl}>{paper.title}</a> : paper.title}</h4>
      <p className="authors">{paper.authors.map((name, i) => <span key={name}>
        {i > 0 && ', '}{name === 'Du, Z.' ? <strong>{name}</strong> : name}
      </span>)}</p>
      <p className="paper-venue">{venueLine}</p>
      <div className="paper-links">
        {paper.links.map(link => <a key={link.href} href={link.href} data-resource={link.label === 'Code' ? 'code' : 'publication'}>{link.label}</a>)}
        {projectUrl && <a href={projectUrl}>Research details</a>}
        <details><summary>BibTeX</summary><div className="citation"><pre>{citation}</pre>
          <CopyButton label="Copy citation" text={citation}/></div></details>
      </div>
    </div>
  </article>;
}

export default function PublicationList() {
  const [group, setGroup] = useState('All');
  const [year, setYear] = useState('');
  const filtered = publications.filter(paper =>
    (group === 'All' || paper.group === group) && (!year || String(paper.year) === year));
  return <>
    <div className="pub-controls">
      <div className="pub-tabs" role="group" aria-label="Publication type">
        {['All', ...categories.map(([key]) => key)].map(item => <button type="button" key={item} aria-pressed={item === group}
          onClick={() => setGroup(item)}>{item}</button>)}
      </div>
      <select aria-label="Publication year" value={year} onChange={e => setYear(e.target.value)}>
        <option value="">All years</option>{years.map(y => <option key={y}>{y}</option>)}
      </select>
    </div>
    <span role="status" className="sr-only">{filtered.length} matching entries</span>
    {filtered.length === 0 && <p className="no-papers">No entries for this year and publication type.</p>}
    {categories.map(([key, heading]) => {
      const papers = filtered.filter(p => p.group === key);
      return papers.length > 0 && <section className="paper-group" key={key}>
        <h3 className="group-title">{heading}</h3>
        {papers.map(paper => <PaperEntry key={paper.id} paper={paper}/>)}
      </section>;
    })}
  </>;
}
