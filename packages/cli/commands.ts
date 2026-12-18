export function parseCommand(argv: string[]): string | null {
  return argv[0] ?? null;
}
