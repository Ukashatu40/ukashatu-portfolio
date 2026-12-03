const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** Format an ISO date or timestamp deterministically (UTC), so server and client agree. */
export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso.length === 10 ? `${iso}T00:00:00Z` : iso));
}
