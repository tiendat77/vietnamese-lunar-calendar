# Vietnamese Lunar Calendar

[![npm version](https://img.shields.io/npm/v/vietnamese-lunar-calendar)](https://www.npmjs.com/package/vietnamese-lunar-calendar)
[![License](https://img.shields.io/badge/license-MIT-blue)](#license)

Convert Gregorian dates to Vietnamese lunar dates (âm lịch) in JavaScript and TypeScript. Look up holidays, Can Chi names, leap months, and auspicious hours, or build a Monday-first calendar with both dates side by side.

Includes TypeScript declarations and has no runtime dependencies.

## Installation

```sh
npm install vietnamese-lunar-calendar
```

## Quick start

Find the lunar date and holiday for February 10, 2024.

```ts
import { LunarDate } from 'vietnamese-lunar-calendar';

const tet = new LunarDate(2024, 2, 10);

console.log([tet.year, tet.month, tet.date]); // [2024, 1, 1]
console.log(tet.getLunarYear());             // Giáp Thìn
console.log(tet.holiday);                    // Tết Nguyên Đán
```

For CommonJS, use `const { LunarDate } = require('vietnamese-lunar-calendar')`.

## API

### LunarDate

Pass a Gregorian date to the constructor. **Numeric months start at 1** in this library and at 0 in JavaScript's `Date` constructor.

```ts
import { LunarDate } from 'vietnamese-lunar-calendar';

new LunarDate();                       // Today
new LunarDate(2024, 2, 10);            // February 10
new LunarDate(new Date(2024, 1, 10));  // Same day
new LunarDate(2024, 2, 10, 7);         // Explicit UTC+7
```

The optional final argument is a UTC offset in hours. It defaults to Vietnam time (UTC+7) and applies to both the lunar conversion and the month length. With a `Date` or no date argument, the library reads the calendar day in the host's local time zone. Pass numeric year, month, and day values to specify the same day across environments.

| Property | Description |
| --- | --- |
| `year`, `month`, `date` | Numeric lunar year, month, and day |
| `daysInMonth` | 29 or 30, also available via `getDaysInMonth()` |
| `isLeap` | Whether the date falls in a leap month |
| `lunarYear`, `lunarMonth`, `lunarDate`, `lunarHour` | Can Chi objects with `can` (heavenly stem) and `chi` (earthly branch) |
| `holiday` | Vietnamese lunar holiday name or `null` |
| `luckyHours` | Auspicious hours or `null` |
| `solarTerm` | Solar term (tiết khí) or `null` |
| `isVegetarianDay` | Whether the day falls on the ten-day vegetarian schedule |

Use `getLunarYear()`, `getLunarMonth()`, or `getLunarDate()` for formatted Can Chi names.

#### Vegetarian days

The schedule changes with the length of the lunar month, including leap months.

| Month length | Lunar days |
| --- | --- |
| 29 days | 1, 8, 14, 15, 18, 23, 24, 27, 28, 29 |
| 30 days | 1, 8, 14, 15, 18, 23, 24, 28, 29, 30 |

```ts
import { LunarDate } from 'vietnamese-lunar-calendar';

const day = new LunarDate(2024, 3, 7);
console.log(day.date);             // 27
console.log(day.daysInMonth);      // 29
console.log(day.isVegetarianDay);  // true
```

### SolarDate

Use `new SolarDate()`, `new SolarDate(date)`, or `new SolarDate(year, month, day)` for Gregorian dates. Each instance exposes `year`, `month`, `date`, `dayInWeek`, `weekDay`, `holiday`, and `isToday`.

### Calendar

`new Calendar(year, month).weeks` returns an array of weeks, each containing seven `CalendarDay` objects from Monday through Sunday. Each day pairs a `SolarDate` with a `LunarDate`. Use `isDisabled` to skip dates outside the requested month.

```ts
import { Calendar } from 'vietnamese-lunar-calendar';

const february = new Calendar(2024, 2);

for (const week of february.weeks) {
  for (const { solar, lunar, isDisabled } of week) {
    if (!isDisabled && lunar.date === 1) {
      console.log(solar.date, lunar.holiday); // 10 Tết Nguyên Đán
    }
  }
}
```

## Contributing

Use Node.js 18 or later for the test runner. From the repository root, install dependencies and run the full suite.

```sh
npm ci
npm test
```

`npm test` builds the library, checks the public TypeScript declarations, and runs the unit tests. To try a specific date locally, run `npm start -- 2024 2 10`.

The public exports live in `src/index.ts`. Calendar classes and Can Chi helpers live in `src/calendar/`, conversion algorithms in `src/astronomy/`, and Vietnamese lookup tables in `src/data/`. The CLI example lives in `examples/convert.ts`.

Run `npm run format` to format the source, examples, and tests. The generated `build/` directory is included in npm packages and ignored by Git.

When [reporting a conversion issue](https://github.com/tiendat77/vietnamese-lunar-calendar/issues), include the Gregorian date, UTC offset, expected lunar date, and actual result.

## Contributors

- [@daichunghy](https://github.com/daichunghy)

## Acknowledgments

Thanks to Hồ Ngọc Đức for the [Vietnamese lunar calendar reference](https://www.informatik.uni-leipzig.de/~duc/amlich/).

## License

[MIT](LICENSE)
