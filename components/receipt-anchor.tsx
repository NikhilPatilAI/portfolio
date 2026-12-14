'use client';

import { useEffect } from 'react';

/**
 * Ties each receipt sheet to the number that opened it, so on desktop the sheet opens beside that number (see
 * .sheet[data-anchored] in globals.css). Numbers in the moving ribbon are left out: the sheet would chase the band.
 */
export function ReceiptAnchor() {
  useEffect(() => {
    if (!CSS.supports('position-area', 'bottom')) return;
    let last: HTMLElement | null = null;
    const onClick = (e: MouseEvent) => {
      const btn = (e.target as Element | null)?.closest<HTMLElement>('[popovertarget^="receipt-"]');
      if (!btn) return;
      const sheet = document.getElementById(btn.getAttribute('popovertarget') ?? '');
      if (!sheet) return;
      last?.style.removeProperty('anchor-name');
      document.querySelectorAll('.sheet[data-anchored]').forEach((s) => s.removeAttribute('data-anchored'));
      if (btn.closest('.ribbons')) {
        last = null;
        return;
      }
      btn.style.setProperty('anchor-name', '--receipt');
      sheet.setAttribute('data-anchored', '');
      last = btn;
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
