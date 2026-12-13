"""Confirm the 20 legacy links and both numeric fallbacks without following redirects.

Default target is the local production build. After an authorized release only,
use --live-sha <full main commit> to require that release on ahmverdun.ca.
"""

import argparse
import http.client
import json
import re
from urllib.parse import urljoin

PUBLIC = "https://ahmverdun.ca"
ROUTES = {
    "/index": "/",
    "/schedules": "/horaires",
    "/pages/2": "/horaires",
    "/photos": "/galerie",
    "/news": "/nouvelles",
    "/news/26": "/inscriptions",
    "/news/27": "/ressources",
    "/news/29": "/contact",
    "/news/33": "/equipes/feminin",
    "/news/34": "/wllv",
    "/news/35": "/tournois",
    "/news/37": "/nouvelles/academie-ahmv-remise-des-bourses",
    "/news/38": "/nouvelles/debut-de-saison-m5-m7",
    "/news/39": "/nouvelles/annulations-22-26-septembre-2026",
    "/albums": "/galerie",
    "/albums/1": "/galerie/tournoi-m11-2025",
    "/albums/2": "/galerie/journee-benevoles-2024",
    "/albums/3": "/galerie/porte-ouverte-hockey-feminin",
    "/albums/4": "/galerie/fete-fin-annee-2025-2026",
    "/storage/5pW35UlsUj1CAOp9lljaN4JAnw5ayAEH70vcajXy.pdf": "/horaires",
    "/news/123456": "/nouvelles",
    "/albums/123456": "/galerie",
}


def request(live, method, path):
    conn = (
        http.client.HTTPSConnection("ahmverdun.ca", timeout=25)
        if live else http.client.HTTPConnection("127.0.0.1", 8080, timeout=10)
    )
    try:
        conn.request(method, path, headers={"Cache-Control": "no-cache"})
        res = conn.getresponse()
        return res.status, res.getheader("Location"), res.read(65536)
    finally:
        conn.close()


def verify_release(expected):
    status, _, body = request(True, "GET", "/healthz")
    health = json.loads(body)
    if (status != 200 or health.get("ok") is not True
            or health.get("service") != "ahmverdun-web" or health.get("release") != expected):
        raise RuntimeError("The public release does not match the intended main commit")
    print(f"Confirmed /healthz release {expected}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--live-sha", help="Expected full SHA of the authorized public release")
    sha = parser.parse_args().live_sha
    if sha is not None:
        if not re.fullmatch(r"[0-9a-f]{40}", sha):
            parser.error("A complete lowercase 40-character commit SHA is required")
        verify_release(sha)
    failures = []
    # The language matrix is local only. Keep the public check at 22 URLs per method.
    languages = (None,) if sha else (None, "fr", "en")
    for method in ("GET", "HEAD"):
        for language in languages:
            passed = 0
            query = f"?from=archive&lang={language}&tag=hockey" if language else ""
            suffix = f"?lang={language}" if language else ""
            for path, target in ROUTES.items():
                source = path + query
                expected = target + suffix
                status, location, _ = request(bool(sha), method, source)
                if (status != 308 or location != expected
                        or urljoin(PUBLIC + source, location) != PUBLIC + expected):
                    failures.append(f"{method} {source}: expected 308 and Location {expected}")
                else:
                    passed += 1
            print(f"{method} {passed}/{len(ROUTES)} relative redirects preserving HTTPS{suffix}")
    if sha:
        verify_release(sha)
    if failures:
        raise SystemExit("\n".join(failures))


if __name__ == "__main__":
    main()
