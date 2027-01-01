/**
 * Planning another day: today, tomorrow, and the days after, a week in all
 * (the timetables of every pack cover at least that). No DOM here, so it is
 * unit-tested.
 */
import type { Clock } from './eta-service.ts';

export const DAYS_AHEAD = 7;

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function shift(date: string, days: number): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** "Sun 3 Jan". */
function named(date: string, weekday: number): string {
  const [, m, d] = date.split('-').map(Number);
  return `${WEEKDAYS[weekday]} ${d} ${MONTHS[m - 1]}`;
}

/** The clock for `offset` days on: that date and weekday, from midnight (today: now). */
export function dayClock(clock: Clock, offset: number): Clock {
  if (offset === 0) return clock;
  return {
    date: shift(clock.date, offset),
    weekday: (clock.weekday + offset) % 7,
    minutes: 0,
  };
}

export function planDays(
  clock: Clock
): { offset: number; date: string; label: string }[] {
  return Array.from({ length: DAYS_AHEAD }, (_, offset) => {
    const c = dayClock(clock, offset);
    return {
      offset,
      date: c.date,
      label:
        offset === 0
          ? 'Today'
          : offset === 1
            ? 'Tomorrow'
            : named(c.date, c.weekday),
    };
  });
}

/** "" today, "tomorrow", "on Sun 3 Jan". */
export function dayWords(clock: Clock, offset: number): string {
  if (offset === 0) return '';
  if (offset === 1) return 'tomorrow';
  const c = dayClock(clock, offset);
  return `on ${named(c.date, c.weekday)}`;
}
