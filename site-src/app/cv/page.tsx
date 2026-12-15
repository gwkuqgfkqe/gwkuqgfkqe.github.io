import { education, experience, honors, profile, projectBySlug, publications, skills } from '../content';
import { pageMetadata } from '../metadata';
import CvViewer from './viewer';

export const metadata = pageMetadata(
  'Curriculum vitae | Zonghan Du',
  'Zonghan Du’s education, research experience, publications, presentations, honors and skills. View the CV online or download the PDF.',
  '/cv/',
);

export default function CVPage() {
  return <main id="main" className="reading-page cv-page">
    <h1>Curriculum vitae</h1>
    <p className="cv-date">PDF updated {profile.updated} · 3 pages</p>
    <CvViewer>
      <div className="cv-text">
        <p>This overview links to the full project descriptions and citations. The PDF includes the complete CV.</p>
        <section>
          <h2>Education</h2>
          {education.map(item => <div key={item.school}>
            <h3>{item.school}</h3>
            <p>{item.degree}</p>
            <p className="source-line">{item.dates} · {item.location} · GPA {item.gpa}</p>
            {item.course && <p>{item.course}</p>}
          </div>)}
        </section>
        <section>
          <h2>Research experience</h2>
          {experience.map(item => <div key={item.institution}>
            <h3>{item.institution}</h3>
            <p>{item.role} · {item.dates}</p>
            <p className="source-line">{item.mentors.join(' and ')}</p>
            <ul>{item.projects.map(id => <li key={id}>
              <a href={'/#project-' + id}>{projectBySlug(id)?.name}</a>
            </li>)}</ul>
          </div>)}
        </section>
        <section>
          <h2>Publications &amp; posters</h2>
          {Array.from(new Set(publications.map(p => p.group))).map(group => <div key={group}>
            <h3>{group}</h3>
            <ol>{publications.filter(p => p.group === group).map(paper => <li key={paper.id}>
              <a href={'/#paper-' + paper.id}>{paper.title}</a>
              <p className="source-line">{paper.venue}{paper.year && ' · ' + paper.year}</p>
            </li>)}</ol>
          </div>)}
        </section>
        <section>
          <h2>Honors &amp; academic service</h2>
          {honors.map(group => <div key={group.name}>
            <h3>{group.name}</h3>
            <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>)}
        </section>
        <section>
          <h2>Skills</h2>
          {skills.map(skill => <div key={skill.name}>
            <h3>{skill.name}</h3><p>{skill.items}</p>
          </div>)}
        </section>
      </div>
    </CvViewer>
  </main>;
}
