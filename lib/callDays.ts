// Days a visitor can suggest for a call: working days in Italy. The first two
// are skipped, because a reply can take that long.

const HOLIDAYS = ["01-01", "01-06", "04-25", "05-01", "06-02", "08-15", "10-04", "11-01", "12-08", "12-25", "12-26"];
// No calls up to and including this day. Move it before a holiday.
const CLOSED_UNTIL = "2027-01-06";
const DAY = 86_400_000;

// Easter Sunday in the Gregorian calendar (Butcher's algorithm).
function easter(year: number): number {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  return Date.UTC(year, Math.floor(n / 31) - 1, (n % 31) + 1);
}

function isWorkingDay(date: Date): boolean {
  const weekday = date.getUTCDay();
  if (weekday === 0 || weekday === 6) return false;
  if (HOLIDAYS.includes(date.toISOString().slice(5, 10))) return false;
  return date.getTime() !== easter(date.getUTCFullYear()) + DAY;
}

// `today` is "YYYY-MM-DD" in Italy.
export function callDays(today: string, count = 10, closedUntil = CLOSED_UNTIL): Date[] {
  const days: Date[] = [];
  // After a closed period the reply has already had its time.
  const skip = today > closedUntil ? 2 : 0;
  const from = today > closedUntil ? today : closedUntil;
  for (let time = Date.parse(from) + DAY; days.length < count + skip; time += DAY) {
    const date = new Date(time);
    if (isWorkingDay(date)) days.push(date);
  }
  return days.slice(skip);
}

// True on working days in Italy from 9:00 to 18:00, outside the closed period.
export function inReplyHours(now: Date, closedUntil = CLOSED_UNTIL): boolean {
  const [day, time] = now.toLocaleString("sv-SE", { timeZone: "Europe/Rome", hourCycle: "h23" }).split(" ");
  const hour = Number(time.slice(0, 2));
  return day > closedUntil && isWorkingDay(new Date(`${day}T00:00:00Z`)) && hour >= 9 && hour < 18;
}

// On the hour, without the lunch break.
export const callTimes = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];
