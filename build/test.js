"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const model_1 = require("./model");
// input solar date (year, month, date) via CLI args, defaults to today
// e.g. `ts-node src/test.ts 2024 1 1`
const [, , yearArg, monthArg, dateArg] = process.argv;
const today = new Date();
const solarYear = yearArg ? Number(yearArg) : today.getFullYear();
const solarMonth = monthArg ? Number(monthArg) : today.getMonth() + 1;
const solarDate = dateArg ? Number(dateArg) : today.getDate();
const solar = new model_1.SolarDate(solarYear, solarMonth, solarDate);
const lunar = new model_1.LunarDate(solarYear, solarMonth, solarDate);
console.log('Solar date:', solar.toString());
console.log('Lunar date:');
console.log(lunar.toString());
