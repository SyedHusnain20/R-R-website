/**
 * "Title | Description" lines, used for workflow steps and metrics.
 * The first "|" is the separator, so the second part may contain more "|".
 */
export interface Pair {
  a: string;
  b: string;
}

export function splitPair(line: string): [string, string] {
  const [first, ...rest] = line.split("|");
  return [first.trim(), rest.join("|").trim()];
}

/** Text with one pair per line, as stored in the form, to rows for the editor. */
export function parsePairs(text: string): Pair[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [a, b] = splitPair(line);
      return { a, b };
    });
}

/**
 * Rows from the editor back to one pair per line. Completely empty rows are
 * dropped. Inside a row, "|" in the first part and line breaks are replaced,
 * because they would break the one-pair-per-line format.
 */
export function serializePairs(rows: Pair[]): string {
  return rows
    .filter((row) => row.a.trim() || row.b.trim())
    .map((row) => `${row.a.replace(/\|/g, "/").replace(/\s*\n\s*/g, " ").trim()} | ${row.b.replace(/\s*\n\s*/g, " ").trim()}`)
    .join("\n");
}
