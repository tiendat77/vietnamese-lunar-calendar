import { WEEKDAY, INTERNATIONAL_HOLIDAYS, findHoliday } from '../data';
import { localDateParts } from './date-parts';

export class SolarDate {
  year: number;
  month: number;
  date: number;
  dayInWeek: number;
  weekDay: string;
  holiday: string | null;
  isToday: boolean;

  constructor(year: number, month: number, date: number);
  constructor(date: Date);
  constructor();
  constructor(...args: [] | [Date] | [number, number, number]) {
    const today = new Date();
    if (args.length === 3) {
      [this.year, this.month, this.date] = args;
      this.dayInWeek = new Date(this.year, this.month - 1, this.date).getDay();
    } else {
      const input = args[0] ?? today;
      ({ year: this.year, month: this.month, date: this.date } = localDateParts(input));
      this.dayInWeek = input.getDay();
    }
    this.weekDay = WEEKDAY[this.dayInWeek];
    this.holiday = findHoliday(INTERNATIONAL_HOLIDAYS, this.month, this.date);
    this.isToday =
      this.year === today.getFullYear() &&
      this.month === today.getMonth() + 1 &&
      this.date === today.getDate();
  }

  toString() {
    const day = String(this.date).padStart(2, '0');
    const month = String(this.month).padStart(2, '0');
    return `${this.dayInWeek} ${day}/${month}/${this.year}`;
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
}
