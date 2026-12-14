import {
  applyPublicResponsePolicy,
  robotsDirectiveForResponse,
} from "../src/lib/response-policy";
import { resolveReleaseIdentity } from "../src/lib/release-identity";

const failures: string[] = [];

function expect(label: string, actual: unknown, expected: unknown) {
  if (actual !== expected) failures.push(`${label}: expected ${String(expected)}, got ${String(actual)}`);
}

expect("preview homepage", robotsDirectiveForResponse({ pathname: "/", status: 200, publicIndexingEnabled: false }), "noindex, nofollow");
expect("production homepage", robotsDirectiveForResponse({ pathname: "/", status: 200, publicIndexingEnabled: true }), "index, follow");
expect("production search", robotsDirectiveForResponse({ pathname: "/recherche", status: 200, publicIndexingEnabled: true }), "noindex, follow");
expect("private AHMV experience", robotsDirectiveForResponse({ pathname: "/experience", status: 200, publicIndexingEnabled: true }), "noindex, nofollow");
expect("production 404", robotsDirectiveForResponse({ pathname: "/missing", status: 404, publicIndexingEnabled: true }), "noindex, follow");
expect("production 500", robotsDirectiveForResponse({ pathname: "/", status: 500, publicIndexingEnabled: true }), "noindex, follow");

const secured = applyPublicResponsePolicy(
  new Response("<!doctype html><title>AHMV</title>", {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8" },
  }),
  new Request("https://ahmverdun.ca/"),
  true,
);

expect("nosniff", secured.headers.get("X-Content-Type-Options"), "nosniff");
expect("referrer policy", secured.headers.get("Referrer-Policy"), "strict-origin-when-cross-origin");
expect("frame policy", secured.headers.get("X-Frame-Options"), "SAMEORIGIN");
expect("permissions policy", secured.headers.get("Permissions-Policy"), "camera=(), geolocation=(), payment=(), usb=()");
expect("production HTML robots", secured.headers.get("X-Robots-Tag"), "index, follow");

const privateExperience = applyPublicResponsePolicy(
  new Response("<!doctype html><title>AHMV Family</title>", {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8" },
  }),
  new Request("https://ahmverdun.ca/experience"),
  true,
);

expect("private experience cache", privateExperience.headers.get("Cache-Control"), "private, no-store");
expect("private experience robots", privateExperience.headers.get("X-Robots-Tag"), "noindex, nofollow");


const identityShaA = "a".repeat(40);
const identityShaB = "b".repeat(40);
const releaseIdentityCases: Array<[string, unknown, unknown, string]> = [
  ["no metadata", undefined, undefined, "unversioned"],
  ["build SHA", identityShaA, undefined, identityShaA],
  ["runtime SHA", undefined, identityShaA, identityShaA],
  ["uppercase build", identityShaA.toUpperCase(), undefined, identityShaA],
  ["uppercase runtime", undefined, identityShaA.toUpperCase(), identityShaA],
  ["matching metadata", identityShaA, identityShaA, identityShaA],
  ["matching case-insensitive metadata", identityShaA.toUpperCase(), identityShaA, identityShaA],
  ["short build SHA", identityShaA.slice(0, 7), undefined, "unversioned"],
  ["short runtime SHA", undefined, identityShaA.slice(0, 7), "unversioned"],
  ["non-hex build SHA", "g".repeat(40), undefined, "unversioned"],
  ["non-hex runtime SHA", undefined, "g".repeat(40), "unversioned"],
  ["long build SHA", identityShaA + "a", undefined, "unversioned"],
  ["long runtime SHA", undefined, identityShaA + "a", "unversioned"],
  ["conflicting metadata", identityShaA, identityShaB, "unversioned"],
  ["malformed build with valid runtime", "abc", identityShaA, "unversioned"],
  ["valid build with malformed runtime", identityShaA, "not-a-sha", "unversioned"],
  ["empty build", "", undefined, "unversioned"],
  ["whitespace build", "   ", undefined, "unversioned"],
  ["non-string build", 42, undefined, "unversioned"],
  ["non-string runtime", undefined, 42, "unversioned"],
];
for (const [label, buildSha, sourceCommit, expected] of releaseIdentityCases) {
  expect(`release identity ${label}`, resolveReleaseIdentity(buildSha, sourceCommit), expected);
}

if (failures.length) {
  console.error("Runtime policy validation failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Runtime policy validation passed.");
