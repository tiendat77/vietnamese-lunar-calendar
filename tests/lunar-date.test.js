const assert = require('node:assert/strict');
const test = require('node:test');
const { LunarDate } = require('..');
const { convertSolar2Lunar } = require('../build/astronomy');
const { VEGETARIAN_DAY } = require('../build/data/vegetarian-day');

const DAY = 86400000;
// The project's existing 30-day list and the 29-day list explicitly requested in issue #1.
const LONG = [1, 8, 14, 15, 18, 23, 24, 28, 29, 30];
const SHORT = [1, 8, 14, 15, 18, 23, 24, 27, 28, 29];
const solarArgs = (t) => {
  const d = new Date(t);
  return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()];
};
const lunarAt = (t, timezone = 7) => new LunarDate(...solarArgs(t), timezone);

function assertMonth(start, length, year, month, isLeap, timezone = 7) {
  const days = [];
  for (let i = 0; i < length; i++) {
    const x = lunarAt(start + i * DAY, timezone);
    assert.deepEqual([x.year, x.month, x.date, x.isLeap], [year, month, i + 1, isLeap]);
    assert.equal(x.daysInMonth, length);
    assert.equal(x.getDaysInMonth(), length);
    if (x.isVegetarianDay) days.push(x.date);
  }
  assert.deepEqual(days, length === 29 ? SHORT : LONG);
  assert.equal(
    lunarAt(start + length * DAY, timezone).date,
    1,
    'next lunar month begins after the measured length',
  );
}

test('short months include the 27th vegetarian day; long months do not', () => {
  assert.equal(new LunarDate(2024, 3, 7).date, 27);
  assert.equal(new LunarDate(2024, 3, 7).isVegetarianDay, true);
  assert.equal(new LunarDate(2023, 3, 18).date, 27);
  assert.equal(new LunarDate(2023, 3, 18).isVegetarianDay, false);
  assert.deepEqual(VEGETARIAN_DAY, LONG, 'existing exported 30-day constant remains unchanged');
});

test('a regular 29-day lunar month provides the complete requested schedule', () => {
  assertMonth(Date.UTC(2024, 1, 10), 29, 2024, 1, false);
});

test('a regular 30-day lunar month preserves the existing schedule', () => {
  assertMonth(Date.UTC(2023, 1, 20), 30, 2023, 2, false);
});

test('regular and leap month two in 2023 have different lengths, then month three begins', () => {
  assertMonth(Date.UTC(2023, 2, 22), 29, 2023, 2, true);
  const before = new LunarDate(2023, 3, 21);
  const after = new LunarDate(2023, 3, 22);
  assert.deepEqual(
    [before.month, before.isLeap, before.date, before.daysInMonth],
    [2, false, 30, 30],
  );
  assert.deepEqual([after.month, after.isLeap, after.date, after.daysInMonth], [2, true, 1, 29]);
  const third = new LunarDate(2023, 4, 20);
  assert.deepEqual([third.month, third.isLeap, third.date], [3, false, 1]);
});

test('a different repeated leap month in 2025 has the short-month schedule', () => {
  assertMonth(Date.UTC(2025, 6, 25), 29, 2025, 6, true);
});

test('length crosses the lunar new year correctly', () => {
  assertMonth(Date.UTC(2024, 0, 11), 30, 2023, 12, false);
  const tet = new LunarDate(2024, 2, 10);
  assert.deepEqual([tet.year, tet.month, tet.date, tet.daysInMonth], [2024, 1, 1, 29]);
});

test('length and vegetarian dates use the same explicit timezone as lunar conversion', () => {
  // Here the new moon crosses midnight between UTC+7 and UTC+8, so month ten is short
  // in the former and long in the latter. No host-local timezone conversion is needed.
  assertMonth(Date.UTC(2020, 10, 15), 29, 2020, 10, false, 7);
  assertMonth(Date.UTC(2020, 10, 15), 30, 2020, 10, false, 8);
  const defaultZone = new LunarDate(2020, 12, 11);
  const explicitZone = new LunarDate(2020, 12, 11, 7);
  const east = new LunarDate(2020, 12, 11, 8);
  assert.deepEqual(
    [defaultZone.date, defaultZone.daysInMonth, defaultZone.isVegetarianDay],
    [27, 29, true],
  );
  assert.deepEqual(explicitZone, defaultZone);
  assert.deepEqual([east.date, east.daysInMonth, east.isVegetarianDay], [27, 30, false]);
});

test('the Date overload, low-level conversion, and class getter agree', () => {
  const date = new LunarDate(new Date(2020, 11, 14), 8);
  assert.deepEqual([date.date, date.daysInMonth, date.getDaysInMonth()], [30, 30, 30]);
  assert.deepEqual(date, new LunarDate(2020, 12, 14, 8));
  const low = convertSolar2Lunar(14, 12, 2020, 8);
  assert.equal(low.daysInMonth, date.daysInMonth);
});

test('month lengths agree with consecutive conversion boundaries over decades and multiple timezones', (testContext) => {
  let checked = 0;

  for (const timezone of [7, 8, 0, -5, 5.5]) {
    let days = [];
    const lengths = new Set();
    let leapMonths = 0;
    for (let t = Date.UTC(1999, 0, 1); t < Date.UTC(2031, 0, 1); t += DAY) {
      const day = lunarAt(t, timezone);
      if (day.date === 1 && days.length) {
        // The first group may start midway through a month; only compare full months.
        if (days[0].date === 1) {
          const length = days.length;
          assert.ok(length === 29 || length === 30);
          lengths.add(length);
          if (days[0].isLeap) leapMonths++;
          const wanted = length === 29 ? SHORT : LONG;

          assert.deepEqual(
            days.map((day) => day.date),
            Array.from({ length }, (_, i) => i + 1),
          );
          assert.deepEqual(
            days.filter((day) => day.isVegetarianDay).map((day) => day.date),
            wanted,
          );
          for (const x of days) {
            const first = days[0];
            assert.deepEqual([x.year, x.month, x.isLeap], [first.year, first.month, first.isLeap]);
            assert.equal(x.daysInMonth, length);
            assert.equal(x.getDaysInMonth(), length);
            checked++;
          }
        }
        days = [];
      }
      days.push(day);
    }
    assert.deepEqual([...lengths].sort(), [29, 30]);
    assert.ok(leapMonths > 0);
  }

  assert.ok(
    checked > 58000,
    `checked ${checked} consecutive valid dates, excluding partial boundary months`,
  );
  testContext.diagnostic(`${checked} valid dates checked`);
});

test('the day before the UTC+8 new moon stays in the previous month', () => {
  const last = new LunarDate(2009, 3, 26, 8);
  const first = new LunarDate(2009, 3, 27, 8);
  assert.deepEqual([last.month, last.date, last.daysInMonth], [2, 30, 30]);
  assert.deepEqual([first.month, first.date], [3, 1]);
});

test('regular and leap lunar dates round-trip across the same month number', () => {
  const { convertLunar2Solar } = require('../build/astronomy');
  for (const [month, day] of [
    [2, 20],
    [3, 22],
    [4, 20],
  ]) {
    const lunar = new LunarDate(2023, month, day);
    assert.deepEqual(
      convertLunar2Solar(lunar.date, lunar.month, lunar.year, Number(lunar.isLeap), 7),
      new Date(2023, month - 1, day),
    );
  }
  assert.equal(convertLunar2Solar(1, 1, 2023, 1, 7), null);
});
