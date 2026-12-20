"""Exercise language selection on a local production build. No external requests."""

import os
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import Error, expect, sync_playwright

ORIGIN = "http://127.0.0.1:8080"
HEADING = {"fr": "Horaires", "en": "Schedules"}


def local_pages_only(route):
    request = route.request
    if (request.url.startswith(ORIGIN + "/") and "/api/" not in request.url
            and request.method in ("GET", "HEAD")):
        route.continue_()
    else:
        route.abort()


def button(page, lang):
    return page.get_by_role("button", name=lang, exact=True).filter(visible=True).first


def verify(page, lang):
    expect(page.locator("html")).to_have_attribute("lang", lang, timeout=3500)
    expect(page.locator("main h1").first).to_have_text(HEADING[lang])
    expect(button(page, lang)).to_have_attribute("aria-pressed", "true")
    other = "fr" if lang == "en" else "en"
    expect(button(page, other)).to_have_attribute("aria-pressed", "false")
    expect(page.locator('link[rel="canonical"]')).to_have_attribute(
        "href", "https://ahmverdun.ca/horaires"
    )


def check(browser, initial, selected, width, legacy):
    context = browser.new_context(
        viewport={"width": width, "height": 900}, service_workers="block", reduced_motion="reduce"
    )
    try:
        context.route("**/*", local_pages_only)
        context.add_init_script(
            "localStorage.setItem('ahmv-communications-preview-hidden', '1');"
            "sessionStorage.setItem('ahmv-communications-preview-seen', '1');"
            f"if (!localStorage.getItem('ahmv-lang')) localStorage.setItem('ahmv-lang', '{selected}');"
        )
        page = context.new_page()
        path = "/schedules" if legacy else "/horaires"
        query = "?lang=" + initial + ("&from=archive" if legacy else "&q=M11#contenu")
        response = page.goto(ORIGIN + path + query, wait_until="networkidle")
        assert response and response.status == 200
        location = urlsplit(page.url)
        assert location.path == "/horaires"
        verify(page, initial)
        if legacy:
            assert parse_qs(location.query) == {"lang": [initial]}
            return
        history_length = page.evaluate("history.length")
        page.evaluate("lang => localStorage.setItem('ahmv-lang', lang)", initial)
        choice = button(page, selected)
        choice.focus()
        choice.press("Enter")
        verify(page, selected)
        expect(choice).to_be_focused()
        assert page.evaluate("localStorage.getItem('ahmv-lang')") == selected
        assert page.evaluate("history.length") == history_length
        # A reload must honor the explicit choice, even with an older preference.
        page.evaluate("lang => localStorage.setItem('ahmv-lang', lang)", initial)
        page.reload(wait_until="networkidle")
        verify(page, selected)
        location = urlsplit(page.url)
        assert location.path == "/horaires" and location.fragment == "contenu"
        assert parse_qs(location.query) == {"lang": [selected], "q": ["M11"]}
    finally:
        context.close()


def main():
    failures = []
    with sync_playwright() as engine:
        browser = engine.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
        try:
            for width in (390, 1440):
                for initial, selected in (("fr", "en"), ("en", "fr")):
                    for legacy in (True, False):
                        case = f"{width}px {initial} " + ("redirect" if legacy else f"keyboard {selected} + reload")
                        try:
                            check(browser, initial, selected, width, legacy)
                        except (AssertionError, Error) as exc:
                            failures.append(case)
                            print("FAIL", case, str(exc)[:175], flush=True)
                        else:
                            print("PASS", case, flush=True)
        finally:
            browser.close()
    if failures:
        raise SystemExit(f"Failed {len(failures)} cases: {failures}")


if __name__ == "__main__":
    main()
