export function formatLocal(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${date.getFullYear()}-${month}-${day}`;
}

export function todayString(): string {
  return formatLocal(new Date());
}

// Add days without causing timezone day shifts
export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00`);
  d.setDate(d.getDate() + days);

  return formatLocal(d);
}

// Add minutes to a time. Returns null if it passes midnight.
export function addMinutes(time: string, minutes: number): string | null {
  const [hours, mins] = time.split(":").map(Number);
  const total = (hours ?? 0) * 60 + (mins ?? 0) + minutes;

  if (total >= 24 * 60) return null;

  const hh = String(Math.floor(total / 60)).padStart(2, "0");
  const mm = String(total % 60).padStart(2, "0");

  return `${hh}:${mm}`;
}

export function minutesBetween(start: string, end: string): number {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);

  return (eh ?? 0) * 60 + (em ?? 0) - ((sh ?? 0) * 60 + (sm ?? 0));
}

export function dayLabel(date: string): string {
  const today = todayString();

  if (date === today) return "Today";
  if (date === addDays(today, 1)) return "Tomorrow";

  return new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
    weekday: "long",
  });
}

export function fullDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function shortDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function isPastTime(
  date: string,
  hour: number,
  minute: number,
  period: string,
): boolean {
  if (date < todayString()) return true;
  if (date > todayString()) return false;

  const hour24 = (hour % 12) + (period === "PM" ? 12 : 0);
  const selectedMinutes = hour24 * 60 + minute;

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  return selectedMinutes <= currentMinutes;
}

export const DURATIONS = [30, 45, 60, 90];

export const REPEATS = [
  { weeks: 1, label: "Just once" },
  { weeks: 2, label: "2 weeks" },
  { weeks: 4, label: "4 weeks" },
  { weeks: 8, label: "8 weeks" },
];

export type Filter = "all" | "available" | "booked";
