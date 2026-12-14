import Image from 'next/image';
import { ReceiptButton } from '@/components/rich-text';
import { SectionHud } from '@/components/section-hud';
import { podcast, sections } from '@/data/content';
import { tint } from '@/lib/style';

const month = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const first = podcast.episodes[0].date;
const last = podcast.episodes[podcast.episodes.length - 1].date;
const weeks = Math.round((Date.parse(last) - Date.parse(first)) / (7 * 864e5));
const featured = podcast.featured.flatMap((n) => podcast.episodes.filter((ep) => ep.n === n));
const rest = podcast.episodes.filter((ep) => !podcast.featured.includes(ep.n));

type Episode = (typeof podcast.episodes)[number];

function Play() {
  return (
    <span className="ep-play" aria-hidden="true">
      <svg viewBox="0 0 16 16">
        <path d="M3 1.5v13l11-6.5z" fill="#111318" />
      </svg>
    </span>
  );
}

function EpisodeCard({ ep, sizes }: { ep: Episode; sizes: string }) {
  return (
    <li className="ep">
      <a href={ep.href} target="_blank" rel="noopener" data-cursor="play">
        <span className="ep-cover">
          <Image src={ep.cover} alt="" width={360} height={360} sizes={sizes} />
          <Play />
        </span>
        <span className="ep-meta">
          EP {String(ep.n).padStart(2, '0')} · {ep.length}
        </span>
        <span className="ep-title">{ep.title}</span>
      </a>
    </li>
  );
}

export function Teaching() {
  return (
    <section className="section gutter" id="teaching" aria-labelledby="teachTitle" style={{ background: 'var(--color-t-iris)' }} data-cur="var(--color-iris-d)">
      <div className="inner">
        <div className="section-head">
          <span className="tag" style={tint('iris')}>
            {sections.teaching.tag}
          </span>
          <h2 className="section-title" id="teachTitle">
            {podcast.name}
          </h2>
          <p className="section-sub">
            {podcast.about} <ReceiptButton id="eps" text="28 episodes" />, {podcast.total} of listening in all.
          </p>
          <SectionHud hue="iris" items={[`${month(first)} to ${month(last)}`, `${podcast.episodes.length} episodes in ${weeks} weeks`, 'Hinglish']} />
          <div className="teach-links">
            {podcast.links.map((link) => (
              <a key={link.label} className="chip" href={link.href} target="_blank" rel="noopener" style={tint(link.hue)}>
                <i aria-hidden="true" />
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>
        <ul className="eps eps-picks" aria-label={`${featured.length} episodes to start with`}>
          <li className="ep ep-show">
            <a href={podcast.show.href} target="_blank" rel="noopener" data-cursor="play">
              <span className="ep-cover">
                <Image src={podcast.show.cover} alt="" width={640} height={640} sizes="(max-width: 699px) 44vw, 200px" />
                <Play />
              </span>
              <span className="ep-meta">The show · {podcast.episodes.length} episodes</span>
              <span className="ep-title">Listen to the whole series on Spotify</span>
            </a>
          </li>
          {featured.map((ep) => (
            <EpisodeCard key={ep.n} ep={ep} sizes="(max-width: 699px) 44vw, 200px" />
          ))}
        </ul>
        {/* The other episodes stay one click away instead of filling a screen. */}
        <details className="eps-more">
          <summary>
            All {podcast.episodes.length} episodes
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3.5 6 8 10.5 12.5 6" />
            </svg>
          </summary>
          <ul className="eps-all" aria-label={`The other ${rest.length} episodes`}>
            {rest.map((ep) => (
              <EpisodeCard key={ep.n} ep={ep} sizes="(max-width: 699px) 30vw, 150px" />
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
