/**
 * Text size for an item name on a fixed-width POS tile: the longer the name, the
 * smaller the text, never below 9px. The name always wraps in full (no clamp),
 * so the cashier can read the whole variant name.
 */
export function tileNameClass(name: string): string {
  const n = (name ?? "").length;
  const size = n <= 18 ? "text-xs" : n <= 30 ? "text-[11px]" : n <= 44 ? "text-[10px]" : "text-[9px]";
  return `${size} font-medium leading-tight break-words text-center`;
}
