import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DAYS_AHEAD, dayClock, dayWords, planDays } from './plan-day.ts';
import { plannedMessage } from './text-message.ts';
import type { Journey } from './eta-service.ts';

// Friday 1 January 2027, 21:38.
const now = { date: '2027-01-01', weekday: 4, minutes: 21 * 60 + 38 };

test('the days you can plan: today, tomorrow, then by name, a week in all', () => {
  assert.equal(DAYS_AHEAD, 7);
  assert.deepEqual(
    planDays(now).map((d) => [d.offset, d.date, d.label]),
    [
      [0, '2027-01-01', 'Today'],
      [1, '2027-01-02', 'Tomorrow'],
      [2, '2027-01-03', 'Sun 3 Jan'],
      [3, '2027-01-04', 'Mon 4 Jan'],
      [4, '2027-01-05', 'Tue 5 Jan'],
      [5, '2027-01-06', 'Wed 6 Jan'],
      [6, '2027-01-07', 'Thu 7 Jan'],
    ]
  );
});

test("another day's clock: its date and weekday, from the start of the day", () => {
  assert.equal(dayClock(now, 0), now);
  assert.deepEqual(dayClock(now, 1), {
    date: '2027-01-02',
    weekday: 5,
    minutes: 0,
  });
  // Across the end of a month and of the week.
  const late = { date: '2027-01-30', weekday: 5, minutes: 600 };
  assert.deepEqual(dayClock(late, 3), {
    date: '2027-02-02',
    weekday: 1,
    minutes: 0,
  });
});

test('the day in words, for messages', () => {
  assert.equal(dayWords(now, 0), '');
  assert.equal(dayWords(now, 1), 'tomorrow');
  assert.equal(dayWords(now, 2), 'on Sun 3 Jan');
});

test('a planned message for another day says which day', () => {
  const j = {
    dep: 500,
    arr: 570,
    mode: 'TRAIN',
    note: null,
    source: 'x',
    temporary: false,
  } as Journey;
  assert.equal(
    plannedMessage('Ballarat', j, 0, 'eta', undefined, 'tomorrow'),
    'Catching the 08:20 tomorrow 🚆 ETA Ballarat 09:30'
  );
  // Today, as before.
  assert.equal(
    plannedMessage('Ballarat', j, 480),
    'Catching the 08:20 🚆 ETA Ballarat 09:30'
  );
});
