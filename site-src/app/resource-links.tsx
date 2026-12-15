import type { publications } from './content';

export function ResourceLinks({ paper }: { paper: typeof publications[number] }) {
  return paper.links.map(link => {
    const page = link.href.match(/\.pdf#page=(\d+)$/i)?.[1];
    const label = page ? link.label + ' (PDF, p. ' + page + ')' : link.label;
    return <a key={link.href} href={link.href} data-resource={link.label}
      aria-label={label + ' for ' + paper.title}>{label}</a>;
  });
}
