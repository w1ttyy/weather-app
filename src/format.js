const COMPASS_DIRECTIONS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

// 360° / 8 directions = 45° per direction; % 8 wraps 338°–360° back to "N"
function degreesToCompass(degrees) {
  return COMPASS_DIRECTIONS[Math.round(degrees / 45) % 8];
}

const LOCALE = "en-US";

const dateFormatter = new Intl.DateTimeFormat(LOCALE, {
  weekday: "long",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

const timeFormatter = new Intl.DateTimeFormat(LOCALE, {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "UTC",
});

// date: "2026-12-04", time: "14:50:00" — the searched location's local time.
// We want to show these numbers unchanged, not converted to the user's time
// zone. So we parse them as UTC ("Z") and also format them in UTC: the two
// cancel out and nothing gets shifted, whatever time zone the user is in
// (not even by a daylight-saving gap). new Date("2026-12-04") alone would be
// UTC midnight and, formatted in the user's zone, could show the previous day.
function formatDateTime(date, time) {
  const dateTime = new Date(`${date}T${time}Z`);
  return `${dateFormatter.format(dateTime)} · ${timeFormatter.format(dateTime)}`;
}

export { degreesToCompass, formatDateTime };
