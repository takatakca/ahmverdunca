export function launchSplashProgress(elapsedMs: number, durationMs: number): number {
  const fraction = Math.max(0, Math.min(1, elapsedMs / durationMs));
  return Math.round(100 * (1 - (1 - fraction) ** 3));
}
