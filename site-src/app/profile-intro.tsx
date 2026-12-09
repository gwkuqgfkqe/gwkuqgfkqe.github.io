import { profile } from './content';

export default function ProfileIntro() {
  return <section id="about" className="profile-intro" aria-labelledby="profile-name">
    <div className="profile-text">
      <h1 id="profile-name">Zonghan Du</h1>
      <nav className="profile-links" aria-label="Profile links">
        <a href={'mailto:' + profile.email}>Email</a><a href="/cv/">CV</a>
        <a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a>
      </nav>
    </div>
    <a className="portrait" href="https://www.braingate.org/team/zonghan-du/" aria-label="Zonghan Du’s BrainGate profile">
      <img src="/zonghan-du.webp" alt="Zonghan Du" width="560" height="560" fetchPriority="high"/>
    </a>
    <div className="intro-columns">
      <section aria-labelledby="academic-bio-title">
        <h2 id="academic-bio-title">Academic background</h2>
        <p>I’m a master’s student in Biomedical Engineering at <a href="https://www.brown.edu/">Brown University</a>. I work with Professor John Simeral at <a href="https://www.braingate.org/team/zonghan-du/">BrainGate</a> and with Professor Todd Herrington at <a href="https://www.massgeneral.org/">Massachusetts General Hospital</a>.</p>
        <p>My research interests include <strong>brain–computer interfaces</strong>, <strong>neural decoding</strong>, <strong>neuromodulation</strong>, and <strong>NeuroAI</strong>. At BrainGate, I develop decoders for hand gestures recorded across sessions. At MGH, I study how intracranial activity relates to approach–avoidance decisions.</p>
        <p>I received my B.Eng. in Computer Science and Technology from <a href="https://www.sysu.edu.cn/sysuen/">Sun Yat-sen University</a>.</p>
      </section>
      <section id="swimming" aria-labelledby="swimming-title">
        <h2 id="swimming-title">Competitive swimming</h2>
        <p>I took up competitive swimming in fifth grade and trained with Coach Zhao Liang through high school. At sixteen, I spent more than four months training with the <a href="https://tyj.gd.gov.cn/sjzw_zsdw/content/post_1948988.html">Guangdong Provincial Swimming Team</a> under Coach Yu Jingang. Back then, I dreamed of swimming at the Olympics.</p>
        <p>In 2020, I <strong>placed first in the 200 m freestyle</strong> at China’s national swimming test for university admission. I’m a <strong>National Class I Swimmer</strong> in China.</p>
        <p>At Sun Yat-sen University, I swam on the team coached by <a href="https://en.wikipedia.org/wiki/Jiao_Liuyang">Jiao Liuyang</a>, who won Olympic gold in the women’s 200 m butterfly at London 2012.</p>
      </section>
    </div>
  </section>;
}
