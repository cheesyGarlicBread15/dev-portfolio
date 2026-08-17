/**
 * Turn a full URL into a clean display domain.
 * e.g. "https://www.newwingrenewables.com/" -> "newwingrenewables.com"
 */
export function formatDomain(url: string): string {
  try {
    const { hostname } = new URL(url);
    return hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
  }
}
