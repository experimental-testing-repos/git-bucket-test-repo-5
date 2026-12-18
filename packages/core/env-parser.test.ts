import { parseEnvInt } from "./env-parser";
export const ok = parseEnvInt("42", 1) === 42;
