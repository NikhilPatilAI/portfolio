import { cardReceipts, podcast, projects, receipts, ribbonWords, type ReceiptId } from '@/data/content';

type Item = string | { fig: string; from: string; id: ReceiptId };

// Every number on the project cards with the project it belongs to, then the podcast's episode count.
const numbers: Item[] = [
  ...projects.flatMap((p) => cardReceipts(p).map((id) => ({ fig: receipts[id].fig, from: p.title, id }))),
  { fig: receipts.eps.fig, from: podcast.name, id: 'eps' },
];

function Track({ items }: { items: readonly Item[] }) {
  // Two copies, so the moving band loops without a gap.
  const doubled = [...items, ...items];
  return (
    <div className="ribbon-track">
      {doubled.flatMap((item, i) => [
        typeof item === 'string' ? (
          <span key={`w${i}`}>{item}</span>
        ) : (
          // A number opens its receipt, the same sheet its project card opens. A pointer shortcut only: the band is
          // hidden from screen readers and skipped by Tab, and every receipt button on the cards stays the way in.
          <span key={`w${i}`}>
            <button type="button" className="ribbon-fig" popoverTarget={`receipt-${item.id}`} tabIndex={-1} title="Open the receipt">
              {item.fig}
              <small>{item.from}</small>
            </button>
          </span>
        ),
        <i key={`d${i}`} />,
      ])}
    </div>
  );
}

/** Two crossing bands between the hero and the work: what I build, then the numbers behind it, each opening its receipt. Decorative for assistive tech; every word and number also appears in the sections below. */
export function Ribbons() {
  return (
    <div className="ribbons" aria-hidden="true">
      <div className="ribbon ribbon-a">
        <Track items={ribbonWords} />
      </div>
      <div className="ribbon ribbon-b">
        <Track items={numbers} />
      </div>
    </div>
  );
}
