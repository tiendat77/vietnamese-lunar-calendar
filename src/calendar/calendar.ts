import { LunarDate } from './lunar';
import { SolarDate } from './solar';

export interface CalendarDay {
  solar: SolarDate;
  lunar: LunarDate;
  isDisabled: boolean;
  isToday: boolean;
}

export class Calendar {
  weeks: CalendarDay[][];

  constructor(
    public year: number,
    public month: number,
  ) {
    const first = new Date(year, month - 1, 1);
    const leadingDays = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month, 0).getDate();
    const weekCount = Math.ceil((leadingDays + daysInMonth) / 7);

    this.weeks = Array.from({ length: weekCount }, (_, week) =>
      Array.from({ length: 7 }, (_, weekday) => {
        const day = week * 7 + weekday + 1 - leadingDays;
        const date = new Date(year, month - 1, day);
        const solar = new SolarDate(date);
        return {
          solar,
          lunar: new LunarDate(date),
          isDisabled: solar.month !== month,
          isToday: solar.isToday,
        };
      }),
    );
  }

  toString() {
    const twoDigit = (value: number) => {
      return value < 10 ? ' ' + value : value;
    };

    let calendar = `-------- Year ${this.year} - Month ${this.month} --------\n`;

    for (const week of this.weeks) {
      for (const day of week) {
        calendar += `${twoDigit(day.solar.date)}   `;
      }

      calendar += '\n';
    }

    return calendar;
  }
}
