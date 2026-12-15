import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { legacyProjects, projectBySlug, projects, publications } from '../../content';
import { pageMetadata } from '../../metadata';
import { ResourceLinks } from '../../resource-links';
import AlignmentDemo from '../../simulation';

type Props = { params: Promise<{slug: string}> };

export function generateStaticParams() {
  return [...projects.map(p => p.id), ...Object.keys(legacyProjects)].map(slug => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projectBySlug((await params).slug);
  if (!project) return {};
  return pageMetadata(project.name + ' | Zonghan Du', project.summary, '/research/' + project.id + '/');
}

export default async function ProjectPage({ params }: Props) {
  const project = projectBySlug((await params).slug);
  if (!project) notFound();
  const index = projects.indexOf(project);
  const previous = projects[index - 1];
  const next = projects[index + 1];
  return <main id="main" className="reading-page">
    <a href={'/#project-' + project.id} className="back-link"><ArrowLeft size={16} aria-hidden="true" />Back to research</a>
    <p className="affiliation">{project.institution}</p>
    <h1>{project.name}</h1>
    <p className="detail-lead">{project.summary}</p>
    {project.paragraphs.map(([title, text]) => <section className="prose-section" key={title}>
      <h2>{title}</h2><p>{text}</p>
    </section>)}
    {project.calibration && <section className="prose-section">
      <h2>Calibration</h2>
      <p>{project.calibration.description}</p>
      <table className="study-table">
        <caption className="sr-only">Offline decoding on the ten-class finger task</caption>
        <thead><tr><th scope="col">Training strategy</th><th scope="col">Labeled trials</th><th scope="col">Macro-F1</th></tr></thead>
        <tbody>{project.calibration.rows.map(row => <tr key={row.strategy}>
          <th scope="row">{row.strategy}</th><td>{row.trials}</td><td>{row.macroF1}</td>
        </tr>)}</tbody>
      </table>
    </section>}
    {project.paragraphs.length === 0 && <section className="prose-section">
      <h2>Methods and results</h2>
      <ul className="research-points">{project.bullets.map(line => <li key={line}>{line}</li>)}</ul>
    </section>}
    {project.id === 'neural-drift' && <AlignmentDemo />}
    {project.resources.length > 0 && <section className="prose-section resources">
      <h2>Related work</h2>
      {project.resources.map(id => {
        const item = publications.find(paper => paper.id === id);
        if (!item) return null;
        return <article key={id}>
          <p className="source-line">{item.venue}{item.year && ' · ' + item.year}</p>
          <h3>{item.title}</h3>
          <div className="paper-links">
            <ResourceLinks paper={item} />
            <a href={'/#paper-' + item.id} aria-label={'Authors & citation for ' + item.title}>Authors &amp; citation</a>
          </div>
        </article>;
      })}
    </section>}
    <nav className="project-nav" aria-label="More research">
      {previous && <a href={'/research/' + previous.id + '/'} rel="prev" aria-label={'Previous project, ' + previous.name}>
        <ArrowLeft size={16} aria-hidden="true" />Previous project
      </a>}
      {next && <a href={'/research/' + next.id + '/'} rel="next" aria-label={'Next project, ' + next.name}>
        Next project<ArrowRight size={16} aria-hidden="true" />
      </a>}
    </nav>
  </main>;
}
