import { expect, test } from "bun:test";
import server from "../src/server";
import { resolveInitialLanguage, urlForLanguageChoice } from "../src/lib/language-preference";

test("explicit language overrides stored preference", () => {
  expect(resolveInitialLanguage("?lang=en", "fr")).toBe("en");
  expect(resolveInitialLanguage("?lang=fr", "en")).toBe("fr");
});
test("missing or invalid language falls back safely", () => {
  expect(resolveInitialLanguage("", "en")).toBe("en");
  expect(resolveInitialLanguage("?lang=es", "en")).toBe("en");
  expect(resolveInitialLanguage("?lang=", null)).toBe("fr");
  expect(resolveInitialLanguage("", "invalid")).toBe("fr");
});

for (const method of ["GET", "HEAD"]) {
  for (const [source, destination] of [
    ["/schedules?lang=en", "/horaires?lang=en"],
    ["/pages/2?lang=fr", "/horaires?lang=fr"],
    ["/index?lang=en&lang=fr", "/?lang=en"],
    ["/news/37?from=archive&lang=fr", "/nouvelles/academie-ahmv-remise-des-bourses?lang=fr"],
    ["/albums/123456?lang=en&tag=hockey", "/galerie?lang=en"],
    ["/news/123456?lang=fr", "/nouvelles?lang=fr"],
    ["/schedules?lang=es", "/horaires"],
    ["/news?lang=&lang=en", "/nouvelles"],
    ["/albums?from=archive", "/galerie"],
    ["/index", "/"],
  ] as const) {
    test(method + " keeps only the supported language on " + source, async () => {
      const response = await server.fetch(new Request("http://localhost" + source, { method }), {}, {});
      expect(response.status).toBe(308);
      expect(response.headers.get("location")).toBe(destination);
    });
  }
}

for (const [initial, selected] of [["fr", "en"], ["en", "fr"]] as const) {
  test("reloading a shared schedule keeps a manual switch to " + selected, () => {
    const href = "https://example.test/horaires?q=M11&lang=" + initial + "&team=feminin#contenu";
    const changed = new URL(urlForLanguageChoice(href, selected)!);
    expect(changed.pathname).toBe("/horaires");
    expect(changed.hash).toBe("#contenu");
    expect(changed.searchParams.get("team")).toBe("feminin");
    expect(changed.searchParams.get("q")).toBe("M11");
    expect(resolveInitialLanguage(changed.search, initial)).toBe(selected);
  });
}

test("changing language leaves other URLs and existing matching links alone", () => {
  for (const search of ["", "?q=M11", "?lang=", "?lang=es", "?lang=en"]) {
    expect(urlForLanguageChoice("https://example.test/horaires" + search, "en")).toBeNull();
  }
});

test("switching an explicit language replaces repeated values with one choice", () => {
  const href = "https://example.test/?lang=fr&lang=en";
  expect(urlForLanguageChoice(href, "en")).toBe("https://example.test/?lang=en");
});
