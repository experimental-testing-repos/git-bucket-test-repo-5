export interface PriorityItem { id: string; priority: number; }
export function sortByPriority(items: PriorityItem[]) { return [...items].sort((a, b) => b.priority - a.priority); }
