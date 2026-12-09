import type { ScheduleRow, ScheduleSpan } from "./types";

const dayMs = 86_400_000;

export function parseDay(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function daysBetween(from: Date, to: Date) {
  return Math.round((to.getTime() - from.getTime()) / dayMs);
}

export function positionOnRange(day: string, from: string, to: string) {
  const start = parseDay(from);
  const end = parseDay(to);
  const span = daysBetween(start, end) + 1;
  return (daysBetween(start, parseDay(day)) / span) * 100;
}

export function monthColumns(from: string, to: string) {
  const start = parseDay(from);
  const end = parseDay(to);
  const columns: { label: string; days: number }[] = [];
  for (let cursor = new Date(start.getFullYear(), start.getMonth(), 1); cursor <= end; cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1)) {
    const monthStart = cursor < start ? start : cursor;
    const monthEnd = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0);
    const clippedEnd = monthEnd > end ? end : monthEnd;
    columns.push({
      label: cursor.toLocaleDateString("pl-PL", { month: "long" }),
      days: daysBetween(monthStart, clippedEnd) + 1,
    });
  }
  return columns;
}

export function formatShort(day: string) {
  const date = parseDay(day);
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  return `${dd}.${mm}`;
}

export function spansOf(row: ScheduleRow): ScheduleSpan[] {
  if (row.milestones?.length) return [];
  if (!row.span) return [];
  return [row.span, ...(row.more ?? [])];
}
