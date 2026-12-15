import ProfileIntro, { Portrait } from './profile-intro';
import VisitorCounter from './visitor-counter';
import SectionContents from './section-contents';
import './homepage.css';
import PublicationList from './publication-list';
import ResearchDetails from './research-details';
import { education, experience, honors, projectBySlug, publications, skills } from './content';

export default function Portfolio() {
  return <main id="main" className="site-main">
    <SectionContents><Portrait /></SectionContents>
    <div className="chapter-column">
      <ProfileIntro />
      <section className="chapter" id="education">
        <header className="chapter-heading"><h2>Education</h2></header>
        <div className="appointments">
          {education.map(school => <article key={school.school}>
            <header className="appointment-heading">
              <h3>{school.school}</h3><span>{school.dates}</span>
            </header>
            <p className="degree">{school.degree}</p>
            <p>{school.location} · GPA {school.gpa}</p>
            {school.course && <p>{school.course}</p>}
          </article>)}
        </div>
      </section>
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
                  <p className="mentor">{job.mentors.length > 1 ? 'Advisors' : 'Advisor'} · {job.advisorUrl
                    ? <a href={job.advisorUrl}>{job.mentors[0]}</a>
                    : job.mentors.join(' and ')}</p>
                  {job.projects.map(id => {
                    const project = projectBySlug(id)!;
                    return <article className="research-entry" key={id} id={'project-' + id}>
                      <h5><a href={'/research/' + id + '/'}>{project.name}</a></h5>
                      <p>{project.summary}</p>
                      <details>
                        <summary>Methods and results<span className="sr-only"> for {project.name}</span></summary>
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
        <PublicationList publications={publications} />
      </section>
      <section className="chapter awards" id="recognition">
        <header className="chapter-heading"><h2>Honors &amp; academic service</h2></header>
        {honors.map(group => <section key={group.name}>
          <h3>{group.name}</h3>
          <ul>{group.items.map(honor => <li key={honor}>{honor}</li>)}</ul>
        </section>)}
      </section>
      <section className="chapter" id="skills">
        <header className="chapter-heading"><h2>Skills</h2></header>
        <dl className="skill-list">{skills.map(skill => <div key={skill.name}>
          <dt>{skill.name}</dt>
          <dd><ul aria-label={skill.name}>{skill.items.split(', ').map(item => <li key={item}>{item}</li>)}</ul></dd>
        </div>)}</dl>
      </section>
    </div>
    <VisitorCounter />
  </main>;
}
