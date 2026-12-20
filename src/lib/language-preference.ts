export type Lang = "fr" | "en";

export function requestedLanguage(params: URLSearchParams): Lang | undefined {
  const value = params.get("lang");
  return value === "fr" || value === "en" ? value : undefined;
}

export function resolveInitialLanguage(search: string, stored: string | null): Lang {
  return requestedLanguage(new URLSearchParams(search)) ?? (stored === "en" ? "en" : "fr");
}

/** Update only an explicit language override, leaving ordinary URLs untouched. */
export function urlForLanguageChoice(href: string, selected: Lang): string | null {
  const url = new URL(href);
  const requested = requestedLanguage(url.searchParams);
  if (!requested || requested === selected) return null;
  url.searchParams.set("lang", selected);
  return url.href;
}
