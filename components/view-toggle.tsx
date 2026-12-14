'use client';

import Link from 'next/link';
import { useEffect, useRef, type ReactNode } from 'react';
import { track } from '@/lib/track';

type View = 'story' | 'quick';

function remember(view: View) {
  try {
    window.localStorage.setItem('view', view);
  } catch {
    // Private windows can refuse storage; the toggle still works for this visit.
  }
  track('quick_view_toggle', { to: view });
}

/**
 * Switches between the full Story page and the one-column Quick view, and remembers the choice. On phones it floats at
 * the bottom of the screen, so it tucks away while the reader scrolls down and comes back as soon as they scroll up.
 */
export function ViewToggle({ current }: { current: View }) {
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const phone = window.matchMedia('(max-width: 699px)');
    let lastY = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        // Small moves, such as a finger resting on the screen, change nothing.
        if (Math.abs(y - lastY) < 8) return;
        const down = y > lastY && y > 160;
        el.classList.toggle('is-tucked', phone.matches && down && !el.contains(document.activeElement));
        lastY = y;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span className="view-toggle" role="group" aria-label="How to read this site" ref={root}>
      <Link href="/" aria-current={current === 'story' ? 'page' : undefined} onClick={() => current !== 'story' && remember('story')}>
        Story
      </Link>
      <Link href="/?view=quick" aria-current={current === 'quick' ? 'page' : undefined} onClick={() => current !== 'quick' && remember('quick')}>
        Quick view
      </Link>
    </span>
  );
}

/** A plain link to the other view that also remembers the choice, for use in running text. */
export function ViewLink({ to, children }: { to: View; children: ReactNode }) {
  return (
    <Link href={to === 'quick' ? '/?view=quick' : '/'} onClick={() => remember(to)}>
      {children}
    </Link>
  );
}
