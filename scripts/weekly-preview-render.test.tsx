import { expect, mock, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import type { ReactNode } from "react";
import { WEEKLY_SCHEDULE_DOCUMENTS } from "../src/data/official-week";

let today = "2026-12-12";
let lang = "fr";
mock.module("@/lib/montreal-date", () => ({
  montrealDateKey: () => today,
  montrealTimeKey: () => "10:00",
}));
mock.module("@/lib/i18n", () => ({
  useI18n: () => ({ lang }),
  formatDate: (value: string) => value,
}));
mock.module("@/lib/team-preference", () => ({ usePreferredTeam: () => ({}) }));
mock.module("@/components/arena-trip-card", () => ({ ArenaTripCard: () => null }));
mock.module("@tanstack/react-router", () => ({
  Link: ({children}: {children: ReactNode}) => <a>{children}</a>,
}));

const { OfficialWeekPreview } = await import("../src/components/official-week-preview");
for (const locale of ["fr", "en"]) {
  for (const [date, currentWeek] of [["2026-12-12",14], ["2026-12-14",15], ["2027-01-03",17]] as const) {
    test(locale + " shows the active bulletin without the expired-week notice on " + date, () => {
      today = date;
      lang = locale;
      const html = renderToStaticMarkup(<OfficialWeekPreview />);
      const source = WEEKLY_SCHEDULE_DOCUMENTS.find((document) => document.week === currentWeek)!;
      expect(html).toContain(source.sourceUrl);
      expect(html).not.toMatch(/dernier PDF|last integrated weekly PDF|prochaines heures de glace|upcoming ice times/i);
    });
  }
  test(locale + " keeps guidance for the current week when only a future PDF is available", () => {
    today = "2026-12-08";
    lang = locale;
    const html = renderToStaticMarkup(<OfficialWeekPreview />);
    expect(html).toContain(locale === "fr" ? "Semaine 15" : "Week 15");
    expect(html).toContain(locale === "fr" ? "prochaines heures de glace" : "upcoming ice times");
  });
  test(locale + " directs families to official schedules after the last bulletin", () => {
    today = "2027-01-04";
    lang = locale;
    const html = renderToStaticMarkup(<OfficialWeekPreview />);
    expect(html).not.toContain(".pdf");
    expect(html).toContain(locale === "fr" ? "prochaines heures de glace" : "upcoming ice times");
    expect(html).toContain(locale === "fr" ? "Voir tous les horaires" : "View all schedules");
  });
}
