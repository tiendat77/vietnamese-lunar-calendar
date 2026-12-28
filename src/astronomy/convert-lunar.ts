import { DEFAULT_TIMEZONE, SYNODIC_MONTH, NEW_MOON_EPOCH } from './utils';
import { jdFromDate } from './julian';
import { getNewMoon } from './new-moon';
import { getLunarMonth11, getLeapMonthOffset } from './lunar';

/** Convert a Gregorian date using the given UTC offset in hours. */
export function convertSolar2Lunar(
  day: number,
  solarMonth: number,
  solarYear: number,
  timezone: number = DEFAULT_TIMEZONE,
) {
  const dayNumber = jdFromDate(day, solarMonth, solarYear);
  // The mean lunation estimate can fall on either side of the local new moon.
  const index = Math.floor((dayNumber - NEW_MOON_EPOCH) / SYNODIC_MONTH);
  let monthStart = getNewMoon(index, timezone);
  let nextStart = getNewMoon(index + 1, timezone);
  if (monthStart > dayNumber) {
    nextStart = monthStart;
    monthStart = getNewMoon(index - 1, timezone);
  } else if (nextStart <= dayNumber) {
    monthStart = nextStart;
    nextStart = getNewMoon(index + 2, timezone);
  }
  const daysInMonth = nextStart - monthStart;

  // Count months from lunar month 11, which contains the winter solstice.
  const monthEleven = getLunarMonth11(solarYear, timezone);
  const beforeAnchor = monthStart <= monthEleven;
  const anchorYear = beforeAnchor ? solarYear - 1 : solarYear;
  const anchor = beforeAnchor ? getLunarMonth11(anchorYear, timezone) : monthEleven;
  const nextAnchor = beforeAnchor ? monthEleven : getLunarMonth11(solarYear + 1, timezone);
  const offset = Math.floor((monthStart - anchor) / 29);
  const leapOffset = nextAnchor - anchor > 365 ? getLeapMonthOffset(anchor, timezone) : Infinity;
  const monthNumber = 11 + offset - (offset >= leapOffset ? 1 : 0);
  const month = monthNumber > 12 ? monthNumber - 12 : monthNumber;
  const year = month >= 11 && offset < 4 ? anchorYear : anchorYear + 1;

  return {
    date: dayNumber - monthStart + 1,
    daysInMonth,
    month,
    year,
    isLeap: offset === leapOffset,
    julian: dayNumber,
  };
}
