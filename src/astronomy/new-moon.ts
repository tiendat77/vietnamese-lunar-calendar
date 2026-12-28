/* Compute the time of the k-th new moon after the new moon of 1/1/1900 13:52 UTC
 * (measured as the number of days since 1/1/4713 BC noon UTC, e.g., 2451545.125 is 1/1/2000 15:00 UTC).
 * Returns a floating number, e.g., 2415079.9758617813 for k=2 or 2414961.935157746 for k=-2
 * Algorithm from: "Astronomical Algorithms" by Jean Meeus, 1998
 */
function newMoonTime(k: number) {
  const T = k / 1236.85; // Time in Julian centuries from 1900 January 0.5
  const T2 = T * T;
  const T3 = T2 * T;
  const radians = Math.PI / 180;

  let meanNewMoon = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  meanNewMoon = meanNewMoon + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * radians); // Mean new moon

  const sunAnomaly = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3; // Sun's mean anomaly
  const moonAnomaly = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3; // Moon's mean anomaly
  const latitudeArgument = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3; // Moon's argument of latitude

  let correction =
    (0.1734 - 0.000393 * T) * Math.sin(sunAnomaly * radians) +
    0.0021 * Math.sin(2 * radians * sunAnomaly);
  correction =
    correction -
    0.4068 * Math.sin(moonAnomaly * radians) +
    0.0161 * Math.sin(radians * 2 * moonAnomaly);
  correction = correction - 0.0004 * Math.sin(radians * 3 * moonAnomaly);
  correction =
    correction +
    0.0104 * Math.sin(radians * 2 * latitudeArgument) -
    0.0051 * Math.sin(radians * (sunAnomaly + moonAnomaly));
  correction =
    correction -
    0.0074 * Math.sin(radians * (sunAnomaly - moonAnomaly)) +
    0.0004 * Math.sin(radians * (2 * latitudeArgument + sunAnomaly));
  correction =
    correction -
    0.0004 * Math.sin(radians * (2 * latitudeArgument - sunAnomaly)) -
    0.0006 * Math.sin(radians * (2 * latitudeArgument + moonAnomaly));
  correction =
    correction +
    0.001 * Math.sin(radians * (2 * latitudeArgument - moonAnomaly)) +
    0.0005 * Math.sin(radians * (2 * moonAnomaly + sunAnomaly));

  let deltaT;
  if (T < -11) {
    deltaT = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
  } else {
    deltaT = -0.000278 + 0.000265 * T + 0.000262 * T2;
  }

  return meanNewMoon + correction - deltaT;
}

export function getNewMoon(k: number, timezone: number) {
  return Math.floor(newMoonTime(k) + 0.5 + timezone / 24);
}
