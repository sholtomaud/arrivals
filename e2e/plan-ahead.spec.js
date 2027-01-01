import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Southern Cross to Ballarat: weekdays every 20 min from 05:00, weekends
// hourly from 07:00; 75 minutes.
const every = (first, gap, n) =>
  Array.from({ length: n }, (_, i) => first + gap * i);
const STATIONS = ['Southern Cross', 'Ballarat'];
const table = (weekdays, starts) => ({
  direction: null,
  dayLabel: weekdays.length === 5 ? 'Weekdays' : 'Weekends',
  days: { weekdays, publicHolidays: false, dates: [] },
  stations: STATIONS,
  services: starts.map((s) => ({
    mode: 'TRAIN',
    note: null,
    stops: [
      [0, s, s, ''],
      [1, s + 75, s + 75, ''],
    ],
  })),
});
const route = {
  id: 'gtfs-1-BAL',
  title: 'Ballarat',
  tables: [
    table([0, 1, 2, 3, 4], every(300, 20, 57)),
    table([5, 6], every(420, 60, 16)),
  ],
};
const index = {
  hash: 'plan-ahead',
  timetables: [
    {
      id: route.id,
      title: route.title,
      url: '',
      source: 'gtfs',
      temporary: false,
      validFrom: null,
      validTo: null,
      sha256: route.id,
      stations: STATIONS,
      sections: ['Train'],
    },
  ],
};

test.use({ serviceWorkers: 'block' });

async function accessible(page, state) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(violations, `${state}: ${JSON.stringify(violations)}`).toEqual([]);
}

test('plan another day: its own timetable, nothing live, shared with the day', async ({
  page,
}) => {
  await page.route('**/data/index.json', (r) => r.fulfill({ json: index }));
  await page.route('**/data/timetables/*.json', (r) =>
    r.fulfill({ json: route })
  );
  await page.addInitScript(() => {
    navigator.share = async (data) => {
      window.__shared = data;
    };
  });
  // Friday 1 January 2027, 21:38.
  await page.clock.setFixedTime(new Date('2027-01-01T21:38:00+11:00'));
  await page.goto('./');
  const from = page.getByRole('combobox', { name: 'From' });
  const to = page.getByRole('combobox', { name: 'To' });
  await from.fill('Southern Cross');
  await page
    .getByRole('option', { name: 'Southern Cross', exact: true })
    .click();
  await to.fill('Ballarat');
  await page.getByRole('option', { name: 'Ballarat', exact: true }).click();
  await expect(page.locator('[data-board-title]')).toHaveText(
    'Next train 21:40'
  );

  const day = page.getByRole('combobox', { name: 'Day' });
  await expect(day.locator('option')).toHaveText([
    'Today',
    'Tomorrow',
    'Sun 3 Jan',
    'Mon 4 Jan',
    'Tue 5 Jan',
    'Wed 6 Jan',
    'Thu 7 Jan',
  ]);
  await expect(day).toHaveValue('0');

  // Tomorrow is a Saturday: the weekend timetable, from its first service.
  await day.selectOption({ label: 'Tomorrow' });
  await expect(page.locator('[data-board-title]')).toHaveText(
    'Tomorrow: first train 07:00'
  );
  await expect(page.locator('[data-eta]')).toHaveText('08:15');
  await expect(page.locator('[data-dep-title]')).toHaveText(
    'Tomorrow: departures to Ballarat'
  );
  await expect(page.locator('[data-now-line]')).toHaveCount(0);
  await expect(page.locator('.dep')).toHaveCount(16);
  await expect(page.locator('[data-countdown]')).toHaveText('');
  for (const live of ['[data-depart]', '[data-onboard]', '[data-track]'])
    await expect(page.locator(live)).toBeHidden();
  await accessible(page, 'planning tomorrow');

  // Tap a service to plan it; share it, with the day.
  await page.locator('.dep', { hasText: '10:00' }).first().click();
  await expect(page.locator('[data-board-title]')).toHaveText(
    'Tomorrow: the 10:00 train'
  );
  await expect(page.locator('[data-eta]')).toHaveText('11:15');
  await page.getByRole('button', { name: 'Send with another app' }).click();
  expect(await page.evaluate(() => window.__shared)).toEqual({
    text: 'Catching the 10:00 tomorrow 🚆 ETA Ballarat 11:15',
  });

  // Monday: the weekday timetable.
  await day.selectOption({ label: 'Mon 4 Jan' });
  await expect(page.locator('[data-board-title]')).toHaveText(
    'Mon 4 Jan: first train 05:00'
  );

  // Back to today: live again.
  await day.selectOption({ label: 'Today' });
  await expect(page.locator('[data-board-title]')).toHaveText(
    'Next train 21:40'
  );
  await expect(page.locator('[data-depart]')).toBeVisible();

  // The app opens on today.
  await day.selectOption({ label: 'Tomorrow' });
  await page.reload();
  await expect(page.getByRole('combobox', { name: 'Day' })).toHaveValue('0');
});
