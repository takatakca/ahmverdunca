import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const auto = readFileSync(".github/workflows/deploy-production-auto.yml", "utf8");
const manual = readFileSync(".github/workflows/deploy-production.yml", "utf8");
const pre = readFileSync(".github/workflows/deploy-preproduction.yml", "utf8");
const sftp = readFileSync("scripts/deploy-production-sftp.sh", "utf8");
const server = readFileSync("src/server.ts", "utf8");
const releaseIdentity = readFileSync("src/lib/release-identity.ts", "utf8");

assert.match(auto, /concurrency:\s*\n\s*group: ahmverdun-production-auto\s*\n\s*cancel-in-progress: true/);
assert.match(manual, /concurrency:\s*\n\s*group: ahmverdun-production-auto\s*\n\s*cancel-in-progress: true/);
assert.match(pre, /concurrency:\s*\n\s*group: ahmverdun-preproduction\s*\n\s*cancel-in-progress: true/);

assert.match(auto, /AHMV_SSH_MAX_ATTEMPTS=6 ahmv-ssh/);
assert.match(auto, /AHMV_SFTP_MAX_ATTEMPTS=4 scripts\/deploy-production-sftp\.sh test/);
assert.doesNotMatch(auto, /AHMV_SSH_MAX_ATTEMPTS=8 ahmv-ssh/);
assert.equal((auto.match(/group: ahmverdun-production-auto/g) ?? []).length, 1);

// CI enforces default-deny indexing and explicit association approval on both paths.
assert.match(manual, /public_indexing:\s*\n\s*description:.*\n\s*required: true\s*\n\s*default: false/);
assert.ok(manual.includes('test "$LAUNCH_CONFIRMATION" = "PUBLIC-INDEXING-APPROVED"'));
assert.ok(manual.includes('test "$AHMV_PRODUCTION_URL" = "https://ahmverdun.ca"'));
assert.ok(manual.includes('AHMV_PRODUCTION_URL RESTART_COMMAND; do'));
assert.ok(manual.includes("grep -qi '^x-robots-tag:.*noindex' \"$SEARCH_HEADERS\""));
assert.ok(!manual.includes("grep -qi '^x-robots-tag: noindex, nofollow' \"$SEARCH_HEADERS\""));
assert.ok(manual.includes("RESTART_COMMAND: "+ "${{ secrets.AHMV_PRODUCTION_RESTART_COMMAND }}"));
assert.doesNotMatch(manual, /public_indexing:[\s\S]*?default: true/);

assert.ok(auto.includes("VITE_PUBLIC_INDEXING: "+ "${{ vars.AHMV_PUBLIC_INDEXING || 'false' }}"));
assert.ok(auto.includes("AHMV_PUBLIC_INDEXING_APPROVAL: "+ "${{ vars.AHMV_PUBLIC_INDEXING_APPROVAL || '' }}"));
assert.ok(auto.includes('"$AHMV_PUBLIC_INDEXING_APPROVAL" != "PUBLIC-INDEXING-APPROVED"'));
assert.ok(!auto.includes("VITE_PUBLIC_INDEXING: "+ "${{ vars.AHMV_PUBLIC_INDEXING || 'true' }}"));

assert.match(auto, /VITE_AHMV_BUILD_SHA:\s*\$\{\{ github\.event\.workflow_run\.head_sha \}\}/);
assert.match(auto, /RESTART_COMMAND:\s*\$\{\{ secrets\.AHMV_PRODUCTION_RESTART_COMMAND \}\}/);
assert.match(auto, /AHMV_PRODUCTION_URL\s*\\\n\s*RESTART_COMMAND/);
assert.match(auto, /ahmv-ssh "\$RESTART_COMMAND"/);
assert.doesNotMatch(auto, /AHMV_APP_ROOT\/current\/tmp\/restart\.txt/);
assert.doesNotMatch(auto, /AHMV_APP_ROOT\/tmp\/restart\.txt/);
assert.match(auto, /SFTP access is available, but production activation requires/);
assert.match(auto, /Refusing to upload or activate a release that cannot be restarted and runtime-certified/);
assert.match(auto, /Passenger is not serving the compiled release SHA/);
assert.match(sftp, /current\/tmp\/restart\.txt/);
assert.doesNotMatch(sftp, /"%s\/tmp\/restart\.txt"/);
assert.match(server, /release:\s*BUILD_RELEASE_SHA/);
assert.match(server, /VITE_AHMV_BUILD_SHA/);
assert.match(manual, /Production Passenger is not serving compiled release \$RELEASE_SHA/);
assert.match(pre, /Preproduction Passenger is not serving compiled release \$RELEASE_SHA/);

// Coolify (Contabo VPS) path: own concurrency group so it never cancels the
// MochaHost rollback path, secrets only by reference, exact-SHA runtime proof.
const coolify = readFileSync(".github/workflows/deploy-coolify.yml", "utf8");
assert.match(coolify, /concurrency:\s*\n\s*group: ahmverdun-production-coolify\s*\n\s*cancel-in-progress: true/);
assert.doesNotMatch(coolify, /group: ahmverdun-production-auto/);
assert.ok(coolify.includes("COOLIFY_DEPLOY_WEBHOOK: " + "${{ secrets.COOLIFY_DEPLOY_WEBHOOK }}"));
assert.ok(coolify.includes("COOLIFY_API_TOKEN: " + "${{ secrets.COOLIFY_API_TOKEN }}"));
assert.ok(coolify.includes("github.event.workflow_run.conclusion == 'success'"));
assert.ok(coolify.includes("github.event.workflow_run.head_branch == 'main'"));
assert.ok(coolify.includes('if [[ ! "$want" =~ ^[0-9a-f]{40}$ ]]'));
assert.ok(coolify.includes("curl -sS --proto '=https'"));
assert.ok(coolify.includes('python3 - "$body_file" "$want" <<\'PY\''));
assert.ok(coolify.includes('payload.get("ok") is not True'));
assert.ok(coolify.includes('payload.get("service") != "ahmverdun-web"'));
assert.ok(coolify.includes('re.fullmatch(r"[0-9a-fA-F]{40}", release)'));
assert.ok(coolify.includes('release.lower() != sys.argv[2]'));
assert.ok(coolify.includes("max-filesize 65536"));
assert.ok(!coolify.includes('echo "attempt $attempt/40: $body"'));
assert.doesNotMatch(coolify, /curl[^\n]*(?:--location| -L)/);
assert.ok(coolify.includes("PUBLIC_INDEXING: " + "${{ vars.AHMV_PUBLIC_INDEXING || 'false' }}"));
assert.ok(coolify.includes("grep -qi '^x-robots-tag:.*noindex'"));
assert.match(server, /process\.env\["SOURCE_COMMIT"\]/);
assert.match(server, /resolveReleaseIdentity\(/);
assert.ok(releaseIdentity.includes("/^[0-9a-f]{40}$/i"));
assert.ok(releaseIdentity.includes('return "unversioned"'));
assert.doesNotMatch(server, /\[0-9a-f\]\{7,40\}/);

// Evaluate the actual job conditions for supported target and CI states.
// The repository variable selects one automatic writer; unknown targets fail closed.
type DeploymentContext = {
  event_name: string;
  event: { workflow_run: { conclusion: string; head_branch: string } };
};
type DeploymentGate = (vars: { AHMV_PRODUCTION_TARGET: string }, github: DeploymentContext) => boolean;
function deploymentGate(workflow: string): DeploymentGate {
  const condition = workflow.match(/^ {2}deploy:\s*\n {4}if: >\n([\s\S]*?)\n\s+runs-on:/m)?.[1];
  assert.ok(condition, "Deployment must have an explicit job gate");
  return new Function("vars", "github", `return (${condition});`) as DeploymentGate;
}
const autoGate = deploymentGate(auto);
const coolifyGate = deploymentGate(coolify);
for (const [target, expected] of [
  ["", [false, true]],
  ["coolify", [false, true]],
  ["mochahost", [true, false]],
  ["unknown", [false, false]],
] as const) {
  const vars = { AHMV_PRODUCTION_TARGET: target };
  for (const conclusion of ["success", "failure", "cancelled"]) {
    for (const head_branch of ["main", "feature/unreviewed"]) {
      const github = { event_name: "workflow_run", event: { workflow_run: { conclusion, head_branch } } };
      const selected = [autoGate(vars, github), coolifyGate(vars, github)];
      assert.deepEqual(selected, conclusion === "success" && head_branch === "main" ? [...expected] : [false, false]);
      assert.ok(selected.filter(Boolean).length <= 1, "Two automatic writers must never be enabled together");
    }
  }
  const dispatch = { event_name: "workflow_dispatch", event: { workflow_run: { conclusion: "", head_branch: "" } } };
  assert.equal(coolifyGate(vars, dispatch), target === "" || target === "coolify");
}
// The legacy manual rollback remains explicitly dispatched and retains its own gates.
assert.match(manual, /on:\s*\n\s*workflow_dispatch:/);

console.log("AHM Verdun deployment concurrency contract passed.");
