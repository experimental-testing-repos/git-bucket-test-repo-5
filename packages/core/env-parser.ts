export function parseEnvInt(raw: string | undefined, fallback: number): number { const n = Number(raw); return Number.isFinite(n) ? n : fallback; }
