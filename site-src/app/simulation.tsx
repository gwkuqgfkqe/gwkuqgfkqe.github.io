'use client';

import { useState } from 'react';

const colors = ['#12645a', '#9a4633', '#345a9a'];
const dots = Array.from({ length: 54 }, (_, i) => {
  const c = i % 3;
  const t = i * 2.39996;
  const r = 9 + (i * 17) % 33;
  return {
    c,
    x: 150 + Math.cos(c * 2.094) * 73 + Math.cos(t) * r * .6,
    y: 130 + Math.sin(c * 2.094) * 57 + Math.sin(t) * r * .6,
  };
});

export default function AlignmentDemo() {
  const [value, setValue] = useState(0);
  const remaining = 1 - value / 100;
  const angle = remaining * .58;
  const moving = dots.map(dot => {
    const x = dot.x - 150;
    const y = dot.y - 130;
    return {
      c: dot.c,
      x: 150 + Math.cos(angle) * x - Math.sin(angle) * y + remaining * 26,
      y: 130 + Math.sin(angle) * x + Math.cos(angle) * y - remaining * 13,
    };
  });

  return <section className="concept" aria-labelledby="demo-heading">
    <h2 id="demo-heading">Aligning two synthetic sessions</h2>
    <p>Each color marks a class. Move the slider to bring the points in the new session back to the outlined reference positions.</p>
    <div className="session-plots">
      {[dots, moving].map((points, i) => <figure key={i}>
        <figcaption>{i ? 'New session' : 'Reference session'}</figcaption>
        <svg viewBox="0 0 300 224" role="img" aria-label={i
          ? 'Three synthetic clusters with ' + value + '% of the rotation and shift removed'
          : 'Three reference clusters of 18 synthetic points each'}>
          <path d="M20 14V207H285" fill="none" stroke="#91a6a2" strokeWidth="1.5" />
          {i === 1 && dots.map((p, j) => <circle key={j} cx={p.x} cy={p.y} r="5" fill="none"
            stroke={colors[p.c]} opacity=".46" strokeWidth="1.5" />)}
          {points.map((p, j) => <circle key={j} cx={p.x} cy={p.y} r="4" fill={colors[p.c]} />)}
        </svg>
      </figure>)}
    </div>
    <div className="concept-control">
      <label htmlFor="alignment">Alignment</label>
      <input id="alignment" type="range" min="0" max="100" step="1" value={value}
        onChange={event => setValue(event.currentTarget.valueAsNumber)}
        aria-valuetext={value + '% of the rotation and shift removed'} />
      <output htmlFor="alignment">{value}%</output>
    </div>
    <p className="concept-caption">This illustration uses a simple rotation and translation. The study used a nonlinear mapping on neural recordings.</p>
  </section>;
}
