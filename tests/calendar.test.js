const assert = require('node:assert/strict');
const test = require('node:test');
const { Calendar, LunarDate, SolarDate, Lunar } = require('..');

test('Monday-first grids cover every day exactly once, including six-week months', () => {
  for (const year of [2021, 2024, 2026]) {
    for (let month = 1; month <= 12; month++) {
      const { weeks } = new Calendar(year, month);
      const length = new Date(year, month, 0).getDate();
      const days = weeks.flat();
      assert.equal(days[0].solar.dayInWeek, 1);
      assert.equal(days.at(-1).solar.dayInWeek, 0);
      assert.ok(weeks.every((week) => week.length === 7 && week.some((day) => !day.isDisabled)));
      assert.deepEqual(
        days.filter((day) => !day.isDisabled).map((day) => day.solar.date),
        Array.from({ length }, (_, index) => index + 1),
      );
    }
  }
});

test('today includes the year and agrees with the solar date', () => {
  const today = new SolarDate();
  for (const year of [today.year, today.year - 1]) {
    const days = new Calendar(year, today.month).weeks.flat();
    assert.equal(days.filter((day) => day.isToday).length, year === today.year ? 1 : 0);
    for (const day of days) assert.equal(day.isToday, day.solar.isToday);
  }
});

test('solar dates support local dates, numeric dates and holidays', () => {
  const date = new SolarDate(2024, 1, 1);
  assert.deepEqual(date, new SolarDate(new Date(2024, 0, 1)));
  assert.equal(date.holiday, 'Tết Dương lịch');
  assert.equal(date.toString(), '1 01/01/2024');
});

test('Tết retains the public Can Chi and holiday APIs', () => {
  const tet = new LunarDate(2024, 2, 10);
  assert.ok(tet.lunarYear instanceof Lunar);
  assert.equal(tet.getLunarYear(), 'Giáp Thìn');
  assert.equal(tet.holiday, 'Tết Nguyên Đán');
});
