const dayMs = 86_400_000;

function calendarDay(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return NaN;
  const time = Date.parse(`${date}T00:00:00Z`);
  if (!Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== date) return NaN;
  return time / dayMs;
}

// The caller supplies today's date in the store's timezone.
// This fixture uses calendar days and one date for the entire order.
export function checkDate({ today, selected, prepDays }) {
  const start = calendarDay(today);
  if (!Number.isFinite(start) || !Array.isArray(prepDays) || prepDays.length === 0) {
    throw new TypeError('Expected a store-local date and at least one product');
  }

  let longest = 0;
  for (const days of prepDays) {
    if (!Number.isInteger(days) || days < 0 || days > 365) {
      throw new RangeError('Each product needs a preparation time from 0 to 365 days');
    }
    longest = Math.max(longest, days);
  }

  const earliestDay = start + longest;
  const earliest = new Date(earliestDay * dayMs).toISOString().slice(0, 10);
  if (selected == null || selected === '') return { status: 'missing', earliest };
  const selection = calendarDay(selected);
  if (!Number.isFinite(selection)) return { status: 'invalid', earliest };
  return { status: selection < earliestDay ? 'too-early' : 'ok', earliest };
}
