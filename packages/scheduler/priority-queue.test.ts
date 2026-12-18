import { sortByPriority } from "./priority-queue";
export const ok = sortByPriority([{ id: "a", priority: 1 }, { id: "b", priority: 5 }])[0].id === "b";
