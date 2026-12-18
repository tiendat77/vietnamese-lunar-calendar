export const PI = Math.PI;

/* Vietnam standard time (UTC+7), the timezone the lunar calendar is defined for */
export const DEFAULT_TIMEZONE = 7;

/* Discard the fractional part of a number, e.g., INT(3.2) = 3 */
export function INT(d: number) {
  return Math.floor(d);
}

/* Get client local timezone offset*/
export function getLocalTimezone() {
  return -(new Date().getTimezoneOffset() / 60);
}

