import {
  SOLAR_TERM,
  NATIONAL_HOLIDAYS,
  findHoliday,
  VEGETARIAN_DAY,
  VEGETARIAN_DAY_SHORT_MONTH,
} from '../data';
import { DEFAULT_TIMEZONE, convertSolar2Lunar, sunLongitude } from '../astronomy';
import {
  Lunar,
  getLunarYear,
  getLunarMonth,
  getLunarDate,
  getLunarHour,
  getLuckyHours,
} from './can-chi';
import { localDateParts } from './date-parts';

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

  private julian: number;

  /** @param timezone UTC offset the lunar date is computed for. Defaults to Vietnam (UTC+7). */
  constructor(year: number, month: number, date: number, timezone?: number);

  constructor(date: Date, timezone?: number);

  constructor(timezone?: number);

  constructor(...args: [number, number, number, number?] | [Date, number?] | [number?]) {
    let input;
    let timezone = DEFAULT_TIMEZONE;
    if (args.length === 3 || args.length === 4) {
      const [year, month, date, offset] = args;
      input = { year, month, date };
      timezone = offset ?? DEFAULT_TIMEZONE;
    } else if (args[0] instanceof Date) {
      input = localDateParts(args[0]);
      timezone = args[1] ?? DEFAULT_TIMEZONE;
    } else {
      input = localDateParts(new Date());
      timezone = args[0] ?? DEFAULT_TIMEZONE;
    }
    const lunar = convertSolar2Lunar(input.date, input.month, input.year, timezone);
    this.year = lunar.year;
    this.month = lunar.month;
    this.date = lunar.date;
    this.daysInMonth = lunar.daysInMonth;

    this.julian = lunar.julian;
    this.isLeap = lunar.isLeap;
    this.isVegetarianDay = (
      lunar.daysInMonth === 29 ? VEGETARIAN_DAY_SHORT_MONTH : VEGETARIAN_DAY
    ).includes(lunar.date);

    this.lunarYear = getLunarYear(lunar.year);
    this.lunarMonth = getLunarMonth(lunar.year, lunar.month);
    this.lunarDate = getLunarDate(this.julian);
    this.lunarHour = getLunarHour(this.julian);

    this.holiday = findHoliday(NATIONAL_HOLIDAYS, lunar.month, lunar.date);
    this.luckyHours = getLuckyHours(this.julian);
    this.solarTerm =
      SOLAR_TERM[Math.floor((sunLongitude(this.julian + 0.5 - timezone / 24) / Math.PI) * 12)];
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
    return this.lunarYear.toString();
  }

  getLunarMonth() {
    return this.lunarMonth.toString();
  }

  getLunarDate() {
    return this.lunarDate.toString();
  }

  toString() {
    const day = `${this.date} (${this.lunarDate.can} ${this.lunarDate.chi})`;
    const month = `${this.month} (${this.lunarMonth.can} ${this.lunarMonth.chi})`;
    const year = `${this.year} (${this.lunarYear.can} ${this.lunarYear.chi})`;
    const hour = this.lunarHour.toString();

    return (
      `Year: ${year}\n` +
      `Month: ${month}\n` +
      `Day: ${day}\n` +
      `Hour: ${hour}\n` +
      `Solar term: ${this.solarTerm}\n` +
      `Lucky hours: ${this.luckyHours}\n` +
      `${this.holiday ? this.holiday + '\n' : ''}` +
      `${this.isVegetarianDay ? 'Vegetarian Day\n' : ''}`
    );
  }
}
