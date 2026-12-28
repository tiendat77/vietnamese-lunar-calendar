import { SYNODIC_MONTH, NEW_MOON_EPOCH } from './utils';
import { jdToDate } from './julian';
import { getNewMoon } from './new-moon';
import { getLunarMonth11, getLeapMonthOffset } from './lunar';

/* Convert a lunar date to the corresponding solar date */
export function convertLunar2Solar(
  lunarDay: number,
  lunarMonth: number,
  lunarYear: number,
  lunarLeap: number,
  timezone: number,
) {
  const anchorYear = lunarMonth < 11 ? lunarYear - 1 : lunarYear;
  const anchor = getLunarMonth11(anchorYear, timezone);
  const nextAnchor = getLunarMonth11(anchorYear + 1, timezone);
  const index = Math.round((anchor - NEW_MOON_EPOCH) / SYNODIC_MONTH);
  let offset = (lunarMonth + 1) % 12;

  if (nextAnchor - anchor > 365) {
    const leapOffset = getLeapMonthOffset(anchor, timezone);
    const leapMonth = ((leapOffset + 9) % 12) + 1;
    if (lunarLeap !== 0 && lunarMonth !== leapMonth) return null;
    if (lunarLeap !== 0 || offset >= leapOffset) offset++;
  } else if (lunarLeap !== 0) {
    return null;
  }

  return jdToDate(getNewMoon(index + offset, timezone) + lunarDay - 1);
}
