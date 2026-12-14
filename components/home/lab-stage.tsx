'use client';

import { useEffect, useRef } from 'react';

// Each stage says in plain words what is on screen, so the drawing explains itself to someone who has never trained a model.
const STAGES = [
  { name: 'Embed', say: 'Each dot is a document on one of my six topics, and similar ones sit close together. The ring is a search query: the lines run to its 4 nearest documents.' },
  { name: 'Attend', say: 'Each word of my tagline looks at the others. The thicker the stream between two words, the more attention one pays to the other.' },
  { name: 'Fire', say: 'A small neural network, 4 inputs to 4 outputs. Signals travel along its weights, one layer at a time.' },
  { name: 'Learn', say: 'A real network trains live on two curved clouds of points. The line of dots that splits them is what it has learned so far.' },
  { name: 'Descend', say: 'Three optimizers, SGD, Momentum and Adam, race downhill on the same error surface to find its lowest point.' },
  { name: 'Generate', say: 'Diffusion: start from random noise and remove a little in each of 40 steps, until a brain appears.' },
];

/**
 * The AI lab beside the name. The markup is server-rendered so nothing shifts; the drawing code loads once the
 * browser is idle after hydration. With reduced motion every stage is a single still frame you can step through.
 */
export function LabStage() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const canvas = el?.querySelector('canvas');
    const hud = el?.querySelector<HTMLElement>('.lab-hud');
    if (!el || !canvas || !hud) return;
    const buttons = [...el.querySelectorAll<HTMLButtonElement>('button[data-stage]')];
    const still = document.documentElement.dataset.motion === 'reduce';
    let lab: { destroy(): void } | null = null;
    let cancelled = false;
    const start = () => {
      // The fonts matter: the canvas draws its labels and the NP monogram in Atkinson.
      Promise.all([import('@/lib/lab'), document.fonts.ready]).then(([{ createLab }]) => {
        if (cancelled) return;
        lab = createLab({ root: el, canvas, hud, buttons, still });
        if (lab) el.classList.add('lab-on');
      });
    };
    // Safari has no requestIdleCallback; a short timeout does the same job there.
    const hasIdle = typeof window.requestIdleCallback === 'function';
    const idle = hasIdle ? window.requestIdleCallback(start, { timeout: 1200 }) : window.setTimeout(start, 300);
    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      lab?.destroy();
      el.classList.remove('lab-on');
    };
  }, []);

  return (
    <div className="lab" ref={root}>
      <p className="sr-only">A small live model beside the name walks through six steps of how AI works: embedding, attention, a forward pass, training, optimization and generation.</p>
      <canvas className="lab-canvas" aria-hidden="true" />
      <div className="lab-top" aria-hidden="true">
        <p className="lab-cap">
          <b />
          Live · a tiny model, showing its work
        </p>
        <p className="lab-hud" />
      </div>
      <div className="lab-foot">
        <div className="lab-stages" role="group" aria-label="Steps of the live model">
          {STAGES.map(({ name, say }, i) => (
            <button key={name} type="button" data-stage={i} data-say={say} aria-pressed={i === 0} className={i === 0 ? 'on' : undefined}>
              <b>{String(i + 1).padStart(2, '0')}</b>
              {name}
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
        <p className="lab-say">
          <span className="lab-say-t">{STAGES[0].say}</span> <a href="/how-i-built-this#lab">How this works</a>
        </p>
      </div>
    </div>
  );
}
