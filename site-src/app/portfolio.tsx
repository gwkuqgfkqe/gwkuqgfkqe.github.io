import ProfileIntro from './profile-intro';
import SectionContents from './section-contents';
import './homepage.css';
import BrainFigure from './brain-figure';
import PublicationList from './publication-list';
import ResearchDetails from './research-details';
import { education, experience, honors, projects, skills } from './content';

export default function Portfolio() {
  return <main id="main" className="site-main">
    <ProfileIntro />
    <div className="academic-layout">
      <SectionContents />
      <div className="chapter-column">
        <section id="research" className="chapter">
          <ResearchDetails>
            {[true, false].map(ongoing =>
              <section className="research-period" key={String(ongoing)} id={ongoing ? 'experience' : undefined}>
                <h3 className="group-title">{ongoing ? 'Ongoing research' : 'Completed research'}</h3>
                {experience.filter(job => job.ongoing === ongoing).map(job =>
                  <section className="research-appointment" key={job.institution}>
                    <header className="appointment-heading">
                      <h4>{job.institution}</h4><span>{job.dates}</span>
                    </header>
                    <p className="role">{job.role} · {job.location}</p>
                    <p className="mentor">{job.mentors.length > 1 ? 'Advisors' : 'Advisor'} · {job.mentors.join(' and ')}</p>
                    {job.projects.map(id => {
                      const project = projects.find(p => p.id === id)!;
                      return <article className="research-entry" key={id}>
                        <h5><a href={'/research/' + id + '/'}>{project.name}</a></h5>
                        <p>{project.summary}</p>
                        <details><summary>Methods and results</summary>
                          <ul className="research-points">{project.bullets.map(line => <li key={line}>{line}</li>)}</ul>
                        </details>
                      </article>;
                    })}
                  </section>
                )}
              </section>
            )}
          </ResearchDetails>
        </section>
        <section id="publications" className="chapter">
          <header className="chapter-heading"><h2>Publications &amp; posters</h2></header>
          <PublicationList />
        </section>
        <section className="chapter" id="education">
          <header className="chapter-heading"><h2>Education</h2></header>
          <div className="appointments">
            {education.map(school => <article key={school.school}>
              <div><h3>{school.school}</h3><p>{school.degree}</p>
                <p>{school.location} · GPA {school.gpa}</p>
                {school.course && <p>{school.course}</p>}
              </div><span>{school.dates}</span>
            </article>)}
          </div>
        </section>
        <section className="chapter awards" id="recognition">
          <header className="chapter-heading"><h2>Honors &amp; academic service</h2></header>
          <ul>{honors.map(honor => <li key={honor}>{honor}</li>)}</ul>
        </section>
        <section className="chapter" id="skills">
          <header className="chapter-heading"><h2>Skills</h2></header>
          <dl className="skill-list">{skills.map(skill => <div key={skill.name}>
            <dt>{skill.name}</dt><dd>{skill.items}</dd>
          </div>)}</dl>
        </section>
        <section id="brain" className="chapter brain-section">
          <header className="chapter-heading"><h2>Interactive brain</h2></header>
          <BrainFigure />
        </section>
        <section id="swimming" className="chapter">
          <header className="chapter-heading"><h2>Competitive swimming</h2></header>
          <div className="swimming-story">
            <p>I started swim training in fifth grade. At sixteen, I spent more than four months training with Guangdong’s provincial team. Back then, I dreamed of swimming at the Olympics.</p>
            <p>In 2020, I placed first in the 200 m freestyle at China’s national swimming test for university admission. I’m a National Class I Swimmer in China.</p>
          </div>
        </section>
      </div>
    </div>
  </main>;
}
