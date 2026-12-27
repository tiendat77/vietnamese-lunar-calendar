import {
  SOLAR_TERM,
  LUCKY_HOURS,
  HEAVENLY_STEM,
  EARTHLY_BRANCH,
  VEGETARIAN_DAY,
  VEGETARIAN_DAY_SHORT_MONTH,
  NATIONAL_HOLIDAYS,
} from '../constant';

import {
  sunLongitude,
  DEFAULT_TIMEZONE,
  convertSolar2Lunar
} from '../solar-lunar';

export class Lunar {

  constructor(
    public can: string,
    public chi: string
  ) { }

  toString(): string {
    return this.can + ' ' + this.chi;
  }
}

export class LunarDate {

  year: number;
  month: number;
  date: number;
  daysInMonth: number;

  lunarHour: Lunar;
  lunarDate: Lunar;
  lunarMonth: Lunar;
  lunarYear: Lunar;

  isLeap: boolean;
  isVegetarianDay: boolean;

  holiday: string | null;
  luckyHours: string | null;
  solarTerm: string | null;

  private julian: number

  /** @param timezone UTC offset the lunar date is computed for. Defaults to Vietnam (UTC+7). */
  constructor(year: number, month: number, date: number, timezone?: number);

  constructor(date: Date, timezone?: number);

  constructor(timezone?: number);

  constructor(...args: any[]) {
    let solarDate: number;
    let solarMonth: number;
    let solarYear: number;
    let timezone: number = DEFAULT_TIMEZONE;

    if (typeof args[0] === 'number' && typeof args[1] === 'number' && typeof args[2] === 'number') {
      // year month date constructor
      solarYear = args[0];
      solarMonth = args[1];
      solarDate = args[2];
      if (typeof args[3] === 'number') {
        timezone = args[3];
      }

    } else if (args[0] instanceof Date) {
      // js Date constructor
      const date: Date = args[0];
      solarYear = date.getFullYear();
      solarMonth = date.getMonth() + 1;
      solarDate = date.getDate();
      if (typeof args[1] === 'number') {
        timezone = args[1];
      }

    } else {
      // empty constructor
      const date = new Date();
      solarYear = date.getFullYear();
      solarMonth = date.getMonth() + 1;
      solarDate = date.getDate();
      if (typeof args[0] === 'number') {
        timezone = args[0];
      }
    }

    const lunar = convertSolar2Lunar(solarDate, solarMonth, solarYear, timezone);

    this.year = lunar.year;
    this.month = lunar.month;
    this.date = lunar.date;
    this.daysInMonth = lunar.daysInMonth;

    this.julian = lunar.julian;
    this.isLeap = lunar.isLeap;
    this.isVegetarianDay = this._checkVegetarianDay(lunar.date, lunar.daysInMonth);

    this.lunarYear = this._getLunarYear(lunar.year);
    this.lunarMonth = this._getLunarMonth(lunar.year, lunar.month);
    this.lunarDate = this._getLunarDate(lunar.julian);
    this.lunarHour = this._getLunarHour(lunar.julian);

    this.holiday = this._getHoliday(lunar.month, lunar.date);
    this.luckyHours = this._getLuckyHours(lunar.julian);
    this.solarTerm = this._getSolarTerm(lunar.julian, timezone);
  }

  getYear() {
    return this.year;
  }

  getMonth() {
    return this.month;
  }

  getDate() {
    return this.date;
  }

  getDaysInMonth(): number {
    return this.daysInMonth;
  }

  getLunarYear() {
    return this.lunarYear.can + ' ' + this.lunarYear.chi;
  }

  getLunarMonth() {
    return this.lunarMonth.can + ' ' + this.lunarMonth.chi;
  }

  getLunarDate() {
    return this.lunarDate.can + ' ' + this.lunarDate.chi;
  }

  toString() {
    const day = `${this.date} (${this.lunarDate.can} ${this.lunarDate.chi})`;
    const month = `${this.month} (${this.lunarMonth.can} ${this.lunarMonth.chi})`;
    const year = `${this.year} (${this.lunarYear.can} ${this.lunarYear.chi})`;
    const hour = this.lunarHour.can + ' ' + this.lunarHour.chi;

    return `Year: ${year}\n` +
      `Month: ${month}\n` +
      `Day: ${day}\n` +
      `Hour: ${hour}\n` +
      `Solar term: ${this.solarTerm}\n` +
      `Lucky hours: ${this.luckyHours}\n` +
      `${this.holiday ? this.holiday + '\n' : ''}` +
      `${this.isVegetarianDay ? 'Vegetarian Day\n': ''}`;
  }

  private _getLunarYear(year: number): Lunar {
    const can = HEAVENLY_STEM[(year + 6) % 10];
    const chi = EARTHLY_BRANCH[(year + 8) % 12];
    return new Lunar(can, chi);
  }

  private _getLunarMonth(year: number, month: number): Lunar {
    const can = HEAVENLY_STEM[(year * 12 + month + 3) % 10];
    const chi = EARTHLY_BRANCH[(month + 1) % 12];
    return new Lunar(can, chi);
  }

  private _getLunarDate(jd: number): Lunar {
    const can = HEAVENLY_STEM[(jd + 9) % 10];
    const chi = EARTHLY_BRANCH[(jd + 1) % 12];
    return new Lunar(can, chi);
  }

  private _getLunarHour(jd: number): Lunar {
    const can = HEAVENLY_STEM[(jd - 1) * 2 % 10];
    const chi = EARTHLY_BRANCH[0];
    return new Lunar(can, chi);
  }

  private _getHoliday(month: number, date: number) {
    return NATIONAL_HOLIDAYS.find(d =>
      d.day === date &&
      d.month === month
    )?.info || null;
  }

  private _getLuckyHours(julian: number) {
    const chi = (julian + 1) % 12;
    const hours = LUCKY_HOURS[chi % 6];  // same values for Ty' (1) and Ngo. (6), for Suu and Mui etc.

    const luckyHours: string[] = [];
    for (let i = 0; i < 12; i++) {
      if (hours.charAt(i) !== '1') {
        continue;
      }
      luckyHours.push(
        `${EARTHLY_BRANCH[i]} (${(i * 2 + 23) % 24}-${(i * 2 + 1) % 24})`
        // `${EARTHLY_BRANCH[i]}`
      );
    }

    return luckyHours.join(', ');
  }

  private _getSolarTerm(julian: number, timezone: number) {
    const sunLong = sunLongitude(julian + 0.5 - timezone / 24) / Math.PI * 12;
    return SOLAR_TERM[Math.floor(sunLong)];
  }

  private _checkVegetarianDay(day: number, daysInMonth: number) {
    const days = daysInMonth === 29 ? VEGETARIAN_DAY_SHORT_MONTH : VEGETARIAN_DAY;
    return days.indexOf(day) !== -1;
  }

}
