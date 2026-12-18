export interface TaskDef { id: string; cmd: string; deps?: string[]; }
export function runTask(task: TaskDef): string {
  return `running:${task.id}`;
}
