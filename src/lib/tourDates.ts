// Tour dates are calendar days ("2025-02-11"), not moments in time. Parsing
// them with new Date() reads them as UTC midnight, the day before in the US.

export function toDateString(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function isUpcoming(endDate: string, today: string): boolean {
  return endDate >= today;
}

export function formatEventDate(date: string, locale?: string): string {
  return new Date(date).toLocaleDateString(locale, { timeZone: 'UTC' });
}

export function googleCalendarUrl(event: { name: string; location: string; startDate: string; endDate: string }): string {
  // Google Calendar treats the end of an all-day event as exclusive
  const dayAfterEnd = new Date(event.endDate);
  dayAfterEnd.setUTCDate(dayAfterEnd.getUTCDate() + 1);

  const start = event.startDate.replace(/-/g, '');
  const end = dayAfterEnd.toISOString().slice(0, 10).replace(/-/g, '');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.name,
    dates: `${start}/${end}`,
    details: `${event.name} at ${event.location}`,
    location: event.location,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
