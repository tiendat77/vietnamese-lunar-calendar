import { SYNODIC_MONTH, NEW_MOON_EPOCH } from './utils';
import { jdFromDate } from './julian';
import { getNewMoon } from './new-moon';
import { getSunLongitude } from './sun-longitude';

/** Month 11 contains the winter solstice, when solar longitude reaches 270°. */
export function getLunarMonth11(year: number, timezone: number) {
  const elapsedDays = jdFromDate(31, 12, year) - Math.floor(NEW_MOON_EPOCH);
  const index = Math.floor(elapsedDays / SYNODIC_MONTH);
  const start = getNewMoon(index, timezone);
  return getSunLongitude(start, timezone) >= 9 ? getNewMoon(index - 1, timezone) : start;
}

/** A leap month begins and ends in the same 30-degree solar sector. */
export function getLeapMonthOffset(anchor: number, timezone: number) {
  const index = Math.round((anchor - NEW_MOON_EPOCH) / SYNODIC_MONTH);
  const sector = (offset: number) =>
    getSunLongitude(getNewMoon(index + offset, timezone), timezone);
  let previous = sector(1);
  for (let offset = 2; offset <= 14; offset++) {
    const current = sector(offset);
    if (current === previous) return offset - 1;
    previous = current;
  }
  return 13;
}
