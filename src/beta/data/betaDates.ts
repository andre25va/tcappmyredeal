const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

/** Parse YYYY-MM-DD as UTC calendar date. */
export function parseIsoDate(iso: string): { y: number; m: number; d: number } {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) throw new Error(`Invalid ISO date: ${iso}`);
  return { y: Number(m[1]), m: Number(m[2]), d: Number(m[3]) };
}

export function isoToUtcDate(iso: string): Date {
  const { y, m, d } = parseIsoDate(iso);
  return new Date(Date.UTC(y, m - 1, d));
}

export function isoSortKey(iso: string): number {
  const { y, m, d } = parseIsoDate(iso);
  return y * 10_000 + m * 100 + d;
}

/** Timeline column: Dec 16 or Jan 5, 2027 */
export function formatTimelineWhen(iso: string): string {
  const { y, m, d } = parseIsoDate(iso);
  const month = SHORT_MONTHS[m - 1];
  if (m === 1 && d >= 1) return `${month} ${d}, ${y}`;
  return `${month} ${d}`;
}

/** All key dates list: Dec 16, or Jan 5, 2027 when the year is not 2026 */
export function formatKeyDateShort(iso: string): string {
  const { y, m, d } = parseIsoDate(iso);
  const base = `${SHORT_MONTHS[m - 1]} ${d}`;
  if (y !== 2026) return `${base}, ${y}`;
  return base;
}

/** Record row: Dec 15, 2026 */
export function formatRecordDate(iso: string): string {
  const { y, m, d } = parseIsoDate(iso);
  return `${SHORT_MONTHS[m - 1]} ${d}, ${y}`;
}

export function formatWeekdayShort(iso: string): string {
  return DOW[isoToUtcDate(iso).getUTCDay()];
}

/** Status line: Dec 25, 2026 */
export function formatStatusAsOf(iso: string): string {
  return formatRecordDate(iso);
}

/** Today page: Friday, Dec 25 */
export function formatTodayHeading(iso: string): string {
  const { m, d } = parseIsoDate(iso);
  return `${DOW[isoToUtcDate(iso).getUTCDay()]}, ${SHORT_MONTHS[m - 1]} ${d}`;
}