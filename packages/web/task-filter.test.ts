import { TaskFilter } from "./task-filter";
export const ok = TaskFilter({ query: "build" }).includes("build");
