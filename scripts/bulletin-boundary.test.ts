import { expect, test } from "bun:test";
import { currentOrUpcomingBulletin } from "../src/data/official-week";
import { montrealDateKey, montrealTimeKey } from "../src/lib/montreal-date";

const transitions = [
  ["2026-12-13", "2026-12-14", 14, 15],
  ["2026-12-20", "2026-12-21", 15, 16],
  ["2026-12-27", "2026-12-28", 16, 17],
  ["2027-01-03", "2027-01-04", 17, undefined],
] as const;

for (const [previousDate, nextDate, beforeWeek, afterWeek] of transitions) {
  for (const [time, expectedDate, expectedTime, expectedWeek] of [
    ["00:00:00.000", previousDate, "19:00", beforeWeek],
    ["04:59:59.999", previousDate, "23:59", beforeWeek],
    ["05:00:00.000", nextDate, "00:00", afterWeek],
    ["05:00:00.001", nextDate, "00:00", afterWeek],
  ] as const) {
    test(`Montreal bulletin at ${nextDate}T${time}Z`, () => {
      const instant = new Date(`${nextDate}T${time}Z`);
      const dateKey = montrealDateKey(instant);
      expect(dateKey).toBe(expectedDate);
      expect(montrealTimeKey(instant)).toBe(expectedTime);
      expect(currentOrUpcomingBulletin(dateKey)?.week).toBe(expectedWeek);
    });
  }
}
