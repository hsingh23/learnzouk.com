import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatEventDate, googleCalendarUrl, isUpcoming, toDateString } from '../src/lib/tourDates.ts';

process.env.TZ = 'America/New_York';

test('shows the date as written, whatever the visitor time zone', () => {
  assert.equal(formatEventDate('2025-02-11', 'en-US'), '2/11/2025');
});

test('an event stays upcoming through its last day', () => {
  const lastEvening = new Date(2025, 1, 12, 21, 0);
  assert.equal(isUpcoming('2025-02-12', toDateString(lastEvening)), true);

  const nextMorning = new Date(2025, 1, 13, 0, 5);
  assert.equal(isUpcoming('2025-02-12', toDateString(nextMorning)), false);
});

test('the calendar link covers the first through the last day', () => {
  const url = new URL(
    googleCalendarUrl({ name: 'Rock & Zouk', location: 'São Paulo, Brazil', startDate: '2025-10-31', endDate: '2025-11-30' })
  );
  assert.equal(url.searchParams.get('dates'), '20251031/20251201');
  assert.equal(url.searchParams.get('text'), 'Rock & Zouk');
  assert.equal(url.searchParams.get('location'), 'São Paulo, Brazil');
});
