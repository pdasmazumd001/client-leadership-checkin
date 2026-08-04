export function formatDate(dateStr: string): string {
  const date = new Date(`${dateStr}T12:00:00`);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatDateRange(start: string, end: string): string {
  return `${formatDate(start)} – ${formatDate(end)}`;
}

export function statusLabel(status: string): string {
  return status.replace(/_/g, " ");
}

export function cn(...classes: Array<string | false | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
