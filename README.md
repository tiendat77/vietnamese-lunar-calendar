# Vietnamese lunar calendar

A JavaScript  library convert solar date to vietnamese lunar date

# Installation

```bash
npm i vietnamese-lunar-calendar
```

# Examples

Convert Solar date to Lunar date

```typescript
import { LunarDate } from 'vietnamese-lunar-calendar';

new LunarDate();

new LunarDate(2022, 2, 1);
/*
  Output:
  Lunar year: 2022
  Lunar month: 1
  Lunar date: 1
*/

new LunarDate(new Date(2022, 1, 1));
/*
  Output:
  Lunar year: 2022
  Lunar month: 1
  Lunar date: 1
*/
```

# Interface

| Property        |                                   |
| --------------- | --------------------------------- |
| year            | lunar year in number              |
| month           | lunar month in number             |
| date            | lunar date in number              |
| daysInMonth     | days in this lunar month (29 or 30), also available as `getDaysInMonth()` |
| lunarYear       | lunar year in ganzhi              |
| lunarMonth      | lunar month in ganzhi             |
| lunarDate       | lunar date in ganzhi              |
| isLeap          | whether this lunar month is a leap month |
| isVegetarianDay | Buddhists vegetarian day          |
| luckyHours      | auspicious time to do something   |
| holiday         | public holidays in Vietnam        |

## Lunar month length and vegetarian days

The month length is calculated in the same timezone as the lunar date (Vietnam UTC+7 by default), including leap months. For example:

```typescript
const day = new LunarDate(2024, 3, 7);
day.daysInMonth;      // 29
day.getDaysInMonth(); // 29
day.isVegetarianDay;  // true: lunar day 27 of a 29-day month
```

The library's ten-day vegetarian schedule is:

- 30-day month: 1, 8, 14, 15, 18, 23, 24, 28, 29, 30.
- 29-day month: 1, 8, 14, 15, 18, 23, 24, 27, 28, 29 (as requested in issue #1).

## Tests

With Node.js 18 or later for the test runner, run `npm ci` and `npm test`. This builds the library, checks its TypeScript entry point and tests the compiled package.

# Thanks

[Hồ Ngọc Đức Lunar Calendar](https://www.informatik.uni-leipzig.de/~duc/amlich/)
