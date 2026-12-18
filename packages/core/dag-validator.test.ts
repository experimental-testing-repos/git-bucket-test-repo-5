import { hasCycle } from "./dag-validator";
export const ok = hasCycle([["a", "a"]]);
