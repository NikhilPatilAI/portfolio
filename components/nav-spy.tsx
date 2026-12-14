'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/**
 * Marks the nav link for where the visitor is: the section in view on the Story page, and Work inside a case study.
 * Cache Components keeps hidden copies of visited pages, so it only looks at its own header and at visible sections.
 */
export function NavSpy() {
  const ref = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const nav = ref.current?.closest('nav');
    if (!nav) return;
    const links = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="/#"]')];
    const mark = (id: string | null) => {
      for (const a of links) {
        if (a.getAttribute('href') === `/#${id}`) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      }
    };

    if (pathname.startsWith('/work/')) {
      mark('work');
      return () => mark(null);
    }
    if (pathname !== '/') return;

    const visible = (el: Element) => el.getClientRects().length > 0;
    const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')].filter(visible);
    const main = sections[0]?.closest('main');
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      // The footer is a sticky reveal behind the page, so Contact counts once the page has lifted off most of it.
      if (main && main.getBoundingClientRect().bottom < window.innerHeight * 0.6) return mark('contact');
      let current: string | null = null;
      for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s.id;
      mark(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mark(null);
    };
  }, [pathname]);

  return <span ref={ref} hidden />;
}
