"""December 2026 bulletin regression against a local build on 127.0.0.1:8080."""

from datetime import datetime
import os

from playwright.sync_api import expect, sync_playwright

ORIGIN = "http://127.0.0.1:8080"
CARD = 'a.interactive-surface[href$=".pdf"]'
PDFS = {
    14: "sjrRWLKwRwnZYSXLof35wszaQqDlEAfgkvFfFV1Z",
    15: "cGcDWJaxqQ3g5DG7W2xOhdcXzpSE2vLgh3VVYddr",
    16: "3UrPTTOM5BK2cVR9k6ubxyRMfHdLSIdSW7LZ9IEH",
    17: "mszme79bUckFtnCi4sbmLX19HyttQN3Z28O84RaD",
}
MONDAYS = [
    ("2026-12-14", 14, 15),
    ("2026-12-21", 15, 16),
    ("2026-12-28", 16, 17),
    ("2027-01-04", 17, None),
]


def instant(day, clock):
    # Toronto is at UTC-5 throughout these four transitions.
    return datetime.fromisoformat(f"{day}T{clock}+00:00")


def local_requests_only(route):
    req = route.request
    if (req.url.startswith(ORIGIN + "/") and "/api/" not in req.url
            and req.method in ("GET", "HEAD")):
        route.continue_()
    else:
        route.abort()


def check_card(page, path, lang, week):
    card = page.locator(CARD)
    expect(card).to_have_count(int(week is not None))
    if week is not None:
        expect(card).to_have_attribute(
            "href", f"https://ahmverdun.com/storage/pages/files/{PDFS[week]}.pdf"
        )
        label = "Semaine" if lang == "fr" else "Week"
        expect(card).to_contain_text(f"{label} {week} ·")
    if path == "/":
        guidance = "prochaines heures de glace" if lang == "fr" else "upcoming ice times"
        if week is None:
            expect(page.locator("body")).to_contain_text(guidance, ignore_case=True)
        else:
            expect(page.locator("body")).not_to_contain_text(guidance, ignore_case=True)
    archive_count = 9 if path == "/horaires" else 0
    expect(page.locator('a[href$=".pdf"]')).to_have_count(archive_count + int(week is not None))


def run_case(browser, path, lang, zone, width, mode):
    context = browser.new_context(
        timezone_id=zone, locale=lang + "-CA", viewport={"width": width, "height": 850},
        service_workers="block", reduced_motion="reduce",
    )
    try:
        context.route("**/*", local_requests_only)
        context.add_init_script(
            f"localStorage.setItem('ahmv-lang', '{lang}');"
            "localStorage.setItem('ahmv-communications-preview-hidden', '1');"
            "sessionStorage.setItem('ahmv-communications-preview-seen', '1');"
        )
        page = context.new_page()
        page.clock.install(time=instant(MONDAYS[0][0], "04:59:00"))
        response = page.goto(ORIGIN + path, wait_until="domcontentloaded", timeout=45000)
        if response is None or response.status != 200:
            raise RuntimeError(f"Failed to open {path}")
        expect(page.locator("html")).to_have_attribute("lang", lang, timeout=25000)
        # The SSR markup alone cannot prove that the client subscribed to midnight.
        page.wait_for_function("""() => {
          const button = document.querySelector('button[aria-controls="mobile-menu"]');
          return button && Object.keys(button).some(key =>
            key.startsWith('__reactProps') && typeof button[key].onClick === 'function');
        }""", timeout=25000)
        for monday, before, after in MONDAYS:
            page.clock.set_system_time(instant(monday, "04:59:00"))
            check_card(page, path, lang, before)
            if mode == "timer":
                page.clock.fast_forward(63000)
            else:
                page.clock.set_system_time(instant(monday, "05:00:01"))
                page.evaluate("window.dispatchEvent(new Event('focus'))")
            check_card(page, path, lang, after)
            print(f"PASS {path} {lang} {zone} {width}px {mode} {monday}", flush=True)
    finally:
        context.close()


def main():
    with sync_playwright() as engine:
        browser = engine.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
        try:
            for path in ("/", "/horaires"):
                for lang, zone, width in (("fr", "America/Toronto", 390), ("en", "America/Vancouver", 1440)):
                    for mode in ("timer", "focus"):
                        run_case(browser, path, lang, zone, width, mode)
        finally:
            browser.close()


if __name__ == "__main__":
    main()
