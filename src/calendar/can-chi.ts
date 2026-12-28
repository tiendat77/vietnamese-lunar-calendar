import { HEAVENLY_STEM, EARTHLY_BRANCH, LUCKY_HOURS } from '../data';
export class Lunar {
  constructor(
    public can: string,
    public chi: string,
  ) {}

  toString(): string {
    return this.can + ' ' + this.chi;
  }
}

export function getLunarYear(year: number): Lunar {
  const can = HEAVENLY_STEM[(year + 6) % 10];
  const chi = EARTHLY_BRANCH[(year + 8) % 12];
  return new Lunar(can, chi);
}

export function getLunarMonth(year: number, month: number): Lunar {
  const can = HEAVENLY_STEM[(year * 12 + month + 3) % 10];
  const chi = EARTHLY_BRANCH[(month + 1) % 12];
  return new Lunar(can, chi);
}

export function getLunarDate(jd: number): Lunar {
  const can = HEAVENLY_STEM[(jd + 9) % 10];
  const chi = EARTHLY_BRANCH[(jd + 1) % 12];
  return new Lunar(can, chi);
}

export function getLunarHour(jd: number): Lunar {
  const can = HEAVENLY_STEM[((jd - 1) * 2) % 10];
  const chi = EARTHLY_BRANCH[0];
  return new Lunar(can, chi);
}

export function getLuckyHours(julian: number) {
  const chi = (julian + 1) % 12;
  const hours = LUCKY_HOURS[chi % 6];

  const luckyHours: string[] = [];
  for (let i = 0; i < 12; i++) {
    if (hours.charAt(i) !== '1') {
      continue;
    }
    luckyHours.push(`${EARTHLY_BRANCH[i]} (${(i * 2 + 23) % 24}-${(i * 2 + 1) % 24})`);
  }

  return luckyHours.join(', ');
}
