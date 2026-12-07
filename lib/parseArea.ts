// lib/parseArea.ts
// Extracts the leading number from strings like "8000 Sft" for numeric sort/filter.
// Display text is never altered — this is only used internally for ordering.
export function parseAreaValue(area: string): number {
  const match = area.match(/[\d,]+/);
  if (!match) return 0;
  return parseInt(match[0].replace(/,/g, ""), 10);
}