export function hasCycle(edges: Array<[string, string]>): boolean { return edges.some(([a, b]) => a === b); }
