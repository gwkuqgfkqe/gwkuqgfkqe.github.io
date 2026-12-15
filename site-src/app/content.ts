import records from './academic.json';

export const profile = {
  name: 'Zonghan Du',
  email: 'zonghan_du@brown.edu',
  github: 'https://github.com/gwkuqgfkqe',
  brainGate: 'https://www.braingate.org/team/zonghan-du/',
  linkedin: 'https://www.linkedin.com/in/zonghan-frank-du/',
  updated: 'December 2, 2026',
};

export const { projects, publications, experience, education, honors, skills } = records;
export const legacyProjects: Record<string, string> = {
  driftfuse: 'gesture-decoding',
  neuroscribe: 'eeg-trajectory',
};

export function projectBySlug(slug: string) {
  return projects.find(project => project.id === (legacyProjects[slug] || slug));
}
