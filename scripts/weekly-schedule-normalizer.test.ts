import test from "node:test";
import assert from "node:assert/strict";
import { normalizeExtractedScheduleRows } from "../src/lib/weekly-schedule-normalizer.ts";
import { filterOfficialWeekActivities } from "../src/lib/official-week-search.ts";
import { louvesSidesInLabel, officialWeekActivityConcernsLouves, officialWeekActivityMatchesPublicTeam } from "../src/lib/official-schedule-team.ts";
import { PUBLIC_TEAM_DIRECTORY } from "../src/data/team-directory.ts";
import { OFFICIAL_WEEK_ACTIVITIES, type OfficialWeekActivity } from "../src/data/official-week.ts";

const context = {
  week: 5,
  weekStart: "2026-10-05",
  weekEnd: "2026-10-11",
  sourceUrl: "https://ahmverdun.com/storage/week5.pdf",
  method: "visual-transcription" as const,
};

const practice: OfficialWeekActivity = {
  id: "practice",
  date: "2026-11-22",
  start: "16:00",
  end: "17:00",
  venue: "Aréna Denis Savard",
  group: "M11 Coyotes",
  activity: "Pratique",
  status: "scheduled",
};

test("English division searches find French labels and keep team phrases together", () => {
  const shared = { ...practice, id: "shared", group: "M15 Bulldogs et M13 Coyotes" };
  const rows = [practice, shared];
  for (const query of ["U11", "U-11", "u 11   COYOTES", "M11 Coyotes"]) {
    assert.deepEqual(filterOfficialWeekActivities(rows, query), [practice]);
  }
  assert.deepEqual(filterOfficialWeekActivities(rows, "U13 Coyotes"), [shared]);
  assert.deepEqual(filterOfficialWeekActivities(rows, "U15 Coyotes"), []);
  assert.deepEqual(filterOfficialWeekActivities(rows, "U1"), []);
});

test("cancellation words use the actual status and combine with a division or venue", () => {
  const cancelled: OfficialWeekActivity = {
    ...practice, id: "cancelled", group: "U11 Coyotes", status: "cancelled",
  };
  const rows = [practice, cancelled];
  for (const query of ["Annulée", "annule", "cancelled", "canceled", "M11 annulée", "cancelled Denis Savard"]) {
    assert.deepEqual(filterOfficialWeekActivities(rows, query), [cancelled]);
  }
  assert.deepEqual(filterOfficialWeekActivities(rows, "U13 cancelled"), []);
  assert.deepEqual(filterOfficialWeekActivities(rows, "M11"), rows);
});

test("schedule search preserves accent, date, time and empty-query behavior", () => {
  const rows = [practice];
  for (const query of ["arena denis savard", "Pratique", "2026-11-22", "16:00", "17:00", " "]) {
    assert.deepEqual(filterOfficialWeekActivities(rows, query), rows);
  }
});

test("compact U12 searches separate Louves sides and include shared practices", () => {
  const activities = [
    "M12 Louves A", "M12 B Louves", "M12 Louves A et B", "M12 Louves",
    "M12 Louves B et M13 Coyotes", "M12 Bulldogs", "M12A Louves",
  ].map((group, index) => ({ ...practice, group, id: String(index) }));
  const ids = (query: string) => filterOfficialWeekActivities(activities, query).map((row) => row.id);
  assert.deepEqual(ids("U12A"), ["0", "2", "3", "6"]);
  for (const query of ["U12B", "m12-b", "U12 Louves B", "M12 B Louves"]) {
    assert.deepEqual(ids(query), ["1", "2", "3", "4"]);
  }
});

test("visual PDF rows normalize without inventing hockey facts", () => {
  const result = normalizeExtractedScheduleRows([
    {
      rowId: "page1-row7",
      date: "2026-10-07",
      start: "21:00",
      end: "22:00",
      venue: "À DENIS",
      activity: "Pratique",
      group: "M19",
      sourcePage: 1,
    },
  ], context);

  assert.deepEqual(result.errors, []);
  assert.equal(result.activities.length, 1);
  assert.equal(result.activities[0]?.arenaSlug, "auditorium-de-verdun");
  assert.equal(result.activities[0]?.venue, "À DENIS");
  assert.equal(result.activities[0]?.group, "M19");
  assert.equal(result.activities[0]?.provenance.method, "visual-transcription");
  assert.equal(result.activities[0]?.provenance.sourcePage, 1);
});

test("unknown venues stay unknown instead of being guessed", () => {
  const result = normalizeExtractedScheduleRows([
    {
      rowId: "page2-row1",
      date: "2026-10-08",
      start: "18:00",
      end: "19:00",
      venue: "Glace inconnue",
      activity: "Pratique",
      group: "M9",
    },
  ], context);

  assert.deepEqual(result.errors, []);
  assert.equal(result.activities[0]?.arenaSlug, undefined);
  assert.equal(result.activities[0]?.venue, "Glace inconnue");
});

test("invalid rows are rejected rather than inferred", () => {
  const result = normalizeExtractedScheduleRows([
    {
      rowId: "bad-time",
      date: "2026-10-09",
      start: "9h12",
      end: "",
      venue: "À DENIS",
      activity: "Match",
      group: "M7",
    },
  ], context);

  assert.equal(result.activities.length, 0);
  assert.equal(result.errors.length, 1);
});


test("team pages never infer colour-only groups as exact teams", () => {
  const getTeam = (id: string) => {
    const found = PUBLIC_TEAM_DIRECTORY.find((team) => team.legacyScheduleTeamId === id);
    assert.ok(found);
    return found;
  };
  const getActivity = (id: string) => {
    const found = OFFICIAL_WEEK_ACTIVITIES.find((activity) => activity.id === id);
    assert.ok(found);
    return found;
  };
  // Shapes the current weeks no longer publish, kept as fixtures so the rules stay covered.
  const fixture = (group: string): OfficialWeekActivity => ({
    id: `fixture-${group}`,
    date: "2026-11-03",
    start: "17:00",
    end: "18:00",
    venue: "Aréna Denis Savard",
    activity: "Pratique",
    group,
    status: "scheduled",
  });

  const m11Leafs = getTeam("2025191400018816");
  const m11Broncos = getTeam("2025191400036563");
  const m11Bulldogs = getTeam("2025191400019259");
  const m11Coyotes = getTeam("2025191400019495");
  const m13Leafs = getTeam("2025191400022838");
  const m13Coyotes = getTeam("2025191400028967");
  const m15Leafs = getTeam("2025191400023578");
  const m15Bulldogs = getTeam("2025191400023783");
  const louves = getTeam("2025191400035012");
  const customHockey = getTeam("2025191400041974");

  const namedM11 = getActivity("ow-1103-1700-m11");
  assert.equal(officialWeekActivityMatchesPublicTeam(namedM11, m11Leafs), true);
  assert.equal(officialWeekActivityMatchesPublicTeam(namedM11, m11Coyotes), true);
  assert.equal(officialWeekActivityMatchesPublicTeam(namedM11, m11Broncos), false);
  assert.equal(officialWeekActivityMatchesPublicTeam(namedM11, m11Bulldogs), false);

  const colourOnly = fixture("M11 bleu et M11 rouge");
  for (const candidate of [m11Leafs, m11Broncos, m11Bulldogs, m11Coyotes]) {
    assert.equal(officialWeekActivityMatchesPublicTeam(colourOnly, candidate), false);
  }

  const m13CoyotesOnly = getActivity("ow-1108-1300-m13-coyotes");
  assert.equal(officialWeekActivityMatchesPublicTeam(m13CoyotesOnly, m13Coyotes), true);
  assert.equal(officialWeekActivityMatchesPublicTeam(m13CoyotesOnly, m13Leafs), false);

  const genericM15 = fixture("M15");
  assert.equal(officialWeekActivityMatchesPublicTeam(genericM15, m15Leafs), true);
  assert.equal(officialWeekActivityMatchesPublicTeam(genericM15, m15Bulldogs), true);
  assert.equal(officialWeekActivityMatchesPublicTeam(genericM15, m13Leafs), false);

  assert.equal(officialWeekActivityMatchesPublicTeam(getActivity("ow-1106-1800-louves"), louves), true);
  // Louves A (the published directory entry) never receives Louves B's games.
  assert.equal(officialWeekActivityMatchesPublicTeam(getActivity("ow-1107-1300-louves-a"), louves), true);
  assert.equal(officialWeekActivityMatchesPublicTeam(getActivity("ow-1107-1200-louves-b"), louves), false);
  assert.equal(officialWeekActivityMatchesPublicTeam(getActivity("ow-1113-2000-louves"), louves), true);
  assert.equal(officialWeekActivityMatchesPublicTeam(getActivity("ow-1103-1800-hsm"), customHockey), true);
  assert.equal(officialWeekActivityMatchesPublicTeam(getActivity("ow-1103-1800-hsm"), m11Leafs), false);
});

test("Louves labels name side A, side B, both, or neither", () => {
  const sides = (label: string) => [...louvesSidesInLabel(label)].sort().join("");
  assert.equal(sides("M12 Louves A"), "A");
  assert.equal(sides("M12 Louves B"), "B");
  assert.equal(sides("M12 B louves"), "B");
  assert.equal(sides("M12 Louves A et B"), "AB");
  assert.equal(sides("M12 Louves A et M12 Louves B"), "AB");
  assert.equal(sides("M12 Louves B et M13 Coyotes"), "B");
  assert.equal(sides("M12 Louves"), "");
  assert.equal(sides("M13 Bulldogs"), "");

  const louvesB = OFFICIAL_WEEK_ACTIVITIES.filter((activity) => officialWeekActivityConcernsLouves(activity, "B"));
  assert.ok(louvesB.some((activity) => activity.id === "ow-1114-1500-louves-b"));
  assert.ok(louvesB.some((activity) => activity.id === "ow-1120-1800-louves"));
  assert.equal(louvesB.some((activity) => activity.id === "ow-1114-1600-louves-a"), false);
});
