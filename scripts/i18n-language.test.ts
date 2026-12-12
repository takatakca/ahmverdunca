import { expect, test } from "bun:test";
import { resolveInitialLanguage } from "../src/lib/i18n";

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
