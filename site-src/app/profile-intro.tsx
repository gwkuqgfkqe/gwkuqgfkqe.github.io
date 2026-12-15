import { FileText, Mail } from 'lucide-react';
import { profile } from './content';

export function Portrait() {
  return <a className="portrait" href={profile.brainGate} aria-label="Zonghan Du’s BrainGate profile">
    <img src="/zonghan-du.webp" alt="Zonghan Du" width="560" height="560" fetchPriority="high" />
  </a>;
}

export default function ProfileIntro() {
  return <section id="about" tabIndex={-1} className="profile-intro" aria-labelledby="profile-name">
    <header className="identity">
      <h1 id="profile-name">{profile.name}</h1>
      <Portrait />
      <nav className="profile-links" aria-label="Profile links">
        <a href={'mailto:' + profile.email}><Mail size={16} aria-hidden="true" />{profile.email}</a>
        <a className="profile-cv" href="/cv/"><FileText size={16} aria-hidden="true" />CV</a>
        <a href={profile.github}>GitHub</a>
        <a href={profile.linkedin}>LinkedIn</a>
      </nav>
    </header>
    <div className="academic-bio">
      <p>I’m a master’s student in Biomedical Engineering at <a href="https://www.brown.edu/">Brown University</a>. At <a href="https://www.braingate.org/">BrainGate</a>, I work with Professor John Simeral on <a href="/research/gesture-decoding/">decoding attempted hand gestures</a> across recording sessions.</p>
      <p>At <a href="https://www.massgeneral.org/">Massachusetts General Hospital</a>, I work with Professor Todd Herrington to study how intracranial activity relates to <a href="/research/seeg/">approach–avoidance decisions</a>.</p>
      <p>My research interests include <strong>brain–computer interfaces</strong>, <strong>neural decoding</strong>, <strong>neuromodulation</strong>, and <strong>NeuroAI</strong>. I received my B.Eng. in Computer Science and Technology from <a href="https://www.sysu.edu.cn/sysuen/">Sun Yat-sen University</a>.</p>
    </div>
    <section id="swimming" aria-labelledby="swimming-title">
      <h2 id="swimming-title">Competitive swimming</h2>
      <p>I started competitive swimming in fifth grade and trained with Coach Zhao Liang through high school. At sixteen, I spent more than four months training with the <a href="https://tyj.gd.gov.cn/sjzw_zsdw/content/post_1948988.html">Guangdong Provincial Swimming Team</a> under Coach Yu Jingang. Back then, I dreamed of swimming at the Olympics.</p>
      <p>In 2020, I <strong>placed first in the 200 m freestyle</strong> at China’s national swimming test for university admission. I’m a <strong>National Class I Swimmer</strong> in China. At Sun Yat-sen University, I swam on the team coached by <a href="https://en.wikipedia.org/wiki/Jiao_Liuyang">Jiao Liuyang</a>, who won the women’s 200 m butterfly at the 2012 London Olympics.</p>
    </section>
  </section>;
}
