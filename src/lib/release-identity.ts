type ReleaseValue = { supplied: boolean; sha?: string };

function releaseValue(value: unknown): ReleaseValue {
  if (value === undefined || value === null) return { supplied: false };
  if (typeof value !== "string") return { supplied: true };
  const trimmed = value.trim();
  if (trimmed.length === 0) return { supplied: false };
  if (!/^[0-9a-f]{40}$/i.test(trimmed)) return { supplied: true };
  return { supplied: true, sha: trimmed.toLowerCase() };
}

/**
 * Resolve the public release identity from build-time and Coolify metadata.
 * Only a complete 40-character Git SHA is publishable. Supplied malformed,
 * abbreviated or conflicting values fail closed to `unversioned`.
 */
export function resolveReleaseIdentity(buildReleaseSha: unknown, sourceCommit: unknown): string {
  const build = releaseValue(buildReleaseSha);
  const source = releaseValue(sourceCommit);

  if (!build.supplied && !source.supplied) return "unversioned";
  if ((build.supplied && !build.sha) || (source.supplied && !source.sha)) return "unversioned";
  if (build.sha && source.sha && build.sha !== source.sha) return "unversioned";

  return build.sha ?? source.sha ?? "unversioned";
}
