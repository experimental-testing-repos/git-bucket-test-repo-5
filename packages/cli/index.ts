import { parseCommand } from "./commands";
export function main(argv: string[]): number {
  const cmd = parseCommand(argv);
  return cmd ? 0 : 1;
}
