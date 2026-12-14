import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { tint } from '@/lib/style';

export const metadata: Metadata = { title: 'Not found' };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="lost gutter">
        <div className="inner" style={{ display: 'grid', gap: 22 }}>
          <span className="tag" style={tint('chili')}>
            Page not found
          </span>
          <h1 className="talk" aria-label="404, page not found">
            <span className="talk-letters">
              <span className="talk-word">
                <span className="talk-ch" style={{ color: 'var(--color-s1)' }}>
                  4
                </span>
                <span className="talk-ch" style={{ color: 'var(--color-s1)' }}>
                  0
                </span>
                <span className="talk-ch" style={{ color: 'var(--color-s1)' }}>
                  4
                </span>
              </span>
            </span>
          </h1>
          {/* DRAFT. The same rule as Legal Bot: when there is no match, don't guess. */}
          <p className="section-sub">Nothing lives at this address. Rather than guess, here are three pages that do.</p>
          <div className="hero-ctas">
            <Link className="btn btn-ink" href="/">
              Back home
            </Link>
            <Link className="btn btn-soft" href="/#work">
              See the work
            </Link>
            <Link className="btn btn-soft" href="/resume">
              Resume
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
