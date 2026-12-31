import type { OfficialWeekActivity } from "@/data/official-week";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr-CA")
    .replace(/\s+/g, " ")
    // A category is a whole token. Keep the words that follow it together,
    // especially on shared ice such as "M15 Bulldogs et M13 Coyotes".
    .replace(/\b[mu][ -]?(\d{1,2})\b/g, "m$1")
    .trim();
}

export function filterOfficialWeekActivities(activities: OfficialWeekActivity[], query: string) {
  const normalized = normalize(query);
  if (!normalized) return activities;

  // The badge comes from the status, even when the published title has no status text.
  const withoutStatus = normalized.replace(/\b(?:annulee?s?|cancell?ed)\b/g, " ");
  const cancelledOnly = withoutStatus !== normalized;
  const phrase = withoutStatus.replace(/\s+/g, " ").trim();
  const categoryOnly = /^m\d{1,2}$/.test(phrase);

  return activities.filter((item) => {
    if (cancelledOnly && item.status !== "cancelled") return false;
    if (!phrase) return true;
    const text = normalize(
      `${item.group} ${item.activity} ${item.venue} ${item.date} ${item.start} ${item.end}`,
    );
    return categoryOnly ? text.split(/\W+/).includes(phrase) : text.includes(phrase);
  });
}
