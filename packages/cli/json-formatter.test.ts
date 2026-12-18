import { formatJson } from "./json-formatter";
export const ok = formatJson({ a: 1 }).includes("\"a\"");
