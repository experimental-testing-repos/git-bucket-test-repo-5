export interface CronJob { name: string; expr: string; }
export function nextRun(job: CronJob): string {
  return `${job.name}@${job.expr}`;
}
