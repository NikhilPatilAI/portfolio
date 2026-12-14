const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-10-23" to "23 Oct 2026", without touching the clock, so pages stay static. */
export function shortDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}

/** "Jun 2025" as a month count: the first day of that month. */
function monthOf(label: string) {
  const [m, y] = label.split(' ');
  return Number(y) * 12 + months.indexOf(m);
}

/**
 * Years worked across roles, as "1.7": overlapping roles count once, a role runs from the first day of its start month
 * to the first day of its end month, "Present" runs to the day this build ran, and the result rounds down so it never
 * overstates. Every deploy refreshes it.
 */
export function yearsWorked(roles: { start: string; end: string }[], today = process.env.NEXT_PUBLIC_BUILD_DATE ?? new Date().toISOString().slice(0, 10)) {
  const [ty, tm, td] = today.split('-').map(Number);
  const now = ty * 12 + tm - 1 + (td - 1) / 31;
  const spans = roles.map((r) => [monthOf(r.start), r.end === 'Present' ? now : monthOf(r.end)] as const).sort((a, b) => a[0] - b[0]);
  let total = 0;
  let reach = -Infinity;
  for (const [from, to] of spans) {
    const start = Math.max(from, reach);
    if (to > start) total += to - start;
    reach = Math.max(reach, to);
  }
  const years = Math.floor((total / 12) * 10) / 10;
  return Number.isInteger(years) ? String(years) : years.toFixed(1);
}
