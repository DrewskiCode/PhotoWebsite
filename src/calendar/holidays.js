// US holidays and well-known observances, computed for any year.
// `off: true` days (federal holidays and the big ones) get a hand-drawn ring;
// the rest get a small label only.
const nth = (y, m, weekday, n) => {               // n-th weekday of a month; n = -1 for the last
  if (n > 0) { const first = new Date(y, m, 1).getDay(); return 1 + ((weekday - first + 7) % 7) + (n - 1) * 7; }
  const last = new Date(y, m + 1, 0), d = last.getDate();
  return d - ((last.getDay() - weekday + 7) % 7);
};
function easter(y) {                               // anonymous Gregorian algorithm
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return [month - 1, day];
}
const LUNAR_NEW_YEAR = { 2026: [1, 17], 2027: [1, 6], 2028: [0, 26] };

export function holidays(y) {
  const SUN = 0, MON = 1, THU = 4;
  const [em, ed] = easter(y);
  const list = [
    [0, 1, "New Year's Day", 'New Year', true],
    [0, nth(y, 0, MON, 3), 'Martin Luther King Jr. Day', 'MLK Day', true],
    [1, 14, "Valentine's Day", 'Valentine', false],
    [1, nth(y, 1, MON, 3), "Presidents' Day", 'Presidents', true],
    [2, nth(y, 2, SUN, 2), 'Daylight saving starts', 'Clocks +1', false],
    [2, 17, "St. Patrick's Day", 'St. Patrick', false],
    [em, ed, 'Easter', 'Easter', true],
    [3, 1, "April Fools' Day", 'April Fools', false],
    [3, 15, 'Tax Day', 'Tax Day', false],
    [4, 5, 'Cinco de Mayo', 'Cinco', false],
    [4, nth(y, 4, SUN, 2), "Mother's Day", 'Mom', false],
    [4, nth(y, 4, MON, -1), 'Memorial Day', 'Memorial', true],
    [5, 19, 'Juneteenth', 'Juneteenth', true],
    [5, nth(y, 5, SUN, 3), "Father's Day", 'Dad', false],
    [6, 4, 'Independence Day', 'July 4th', true],
    [8, nth(y, 8, MON, 1), 'Labor Day', 'Labor Day', true],
    [9, nth(y, 9, MON, 2), "Indigenous Peoples' Day", 'Indig\u00adenous Peoples', false],
    [9, 31, 'Halloween', 'Halloween', true],
    [10, nth(y, 10, SUN, 1), 'Daylight saving ends', 'Clocks −1', false],
    [10, 11, 'Veterans Day', 'Veterans', true],
    [10, nth(y, 10, THU, 4), 'Thanksgiving', 'Thanks\u00adgiving', true],
    [11, 24, 'Christmas Eve', 'Xmas Eve', false],
    [11, 25, 'Christmas', 'Christmas', true],
    [11, 31, "New Year's Eve", "NYE", false],
  ];
  if (LUNAR_NEW_YEAR[y]) list.push([...LUNAR_NEW_YEAR[y], 'Lunar New Year', 'Lunar NY', false]);
  const out = {};
  for (const [m, d, name, short, off] of list) (out[`${m}-${d}`] ||= []).push({ name, short, off });
  return out;
}
