import { Calendar, CalendarDay, Lunar, LunarDate, SolarDate } from '..';

// TypeScript consumers see both the property and the getter through the package's declared entry point.
const lunar = new LunarDate(2024, 3, 7);
const length: number = lunar.daysInMonth;
const sameLength: number = lunar.getDaysInMonth();
const vegetarian: boolean = lunar.isVegetarianDay;
void [length, sameLength, vegetarian];

const cell: CalendarDay = new Calendar(2024, 2).weeks[0][0];
const solar: SolarDate = cell.solar;
const yearName: Lunar = cell.lunar.lunarYear;
void [solar, yearName];
