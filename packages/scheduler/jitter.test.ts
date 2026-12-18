import { computeJitter } from "./jitter";
export const ok = computeJitter(1000) === 150;
