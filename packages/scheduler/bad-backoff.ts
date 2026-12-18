export function badBackoff(attempt: number): number {
  return attempt * 999999;
}
