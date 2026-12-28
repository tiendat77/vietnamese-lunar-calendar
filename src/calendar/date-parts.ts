export function localDateParts(value: Date) {
  return { year: value.getFullYear(), month: value.getMonth() + 1, date: value.getDate() };
}
