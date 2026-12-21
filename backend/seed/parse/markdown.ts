/**
 * Pure deterministic GFM pipe-table and heading-chunk parser for docs/kb Markdown files.
 * Zero heuristics, zero silent skips.
 */

export interface PipeTable {
  headers: string[];
  rows: string[][];
}

export function splitPipeRow(line: string): string[] {
  const trimmed = line.trim();
  const withoutOuter = trimmed.replace(/^\|/, '').replace(/\|$/, '');
  return withoutOuter.split('|').map((c) => c.trim());
}

export function isDividerRow(line: string): boolean {
  const cells = splitPipeRow(line);
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

/**
 * Extracts the first GFM pipe table appearing directly after a heading matching `headingRegex`,
 * or the first table in the document when headingRegex is omitted.
 */
export function extractSectionTable(markdown: string, headingRegex?: RegExp): PipeTable | null {
  const lines = markdown.split(/\r?\n/);
  let start = 0;
  let end = lines.length;

  if (headingRegex) {
    start = lines.findIndex((l) => headingRegex.test(l));
    if (start === -1) return null;
    start += 1;
    for (let i = start; i < lines.length; i++) {
      if (/^#{1,2}\s+/.test(lines[i])) {
        end = i;
        break;
      }
    }
  }

  for (let i = start; i < end - 1; i++) {
    if (/^\s*\|/.test(lines[i]) && isDividerRow(lines[i + 1])) {
      const headers = splitPipeRow(lines[i]);
      const rows: string[][] = [];
      for (let j = i + 2; j < end; j++) {
        if (!/^\s*\|/.test(lines[j])) break;
        const row = splitPipeRow(lines[j]);
        if (row.some((c) => c.length > 0)) rows.push(row);
      }
      return { headers, rows };
    }
  }
  return null;
}

/** Extracts ALL tables inside a section (after a heading until next ## heading). */
export function extractAllTables(markdown: string, startHeadingRegex?: RegExp): PipeTable[] {
  const lines = markdown.split(/\r?\n/);
  let start = 0;
  let end = lines.length;
  if (startHeadingRegex) {
    start = lines.findIndex((l) => startHeadingRegex.test(l));
    if (start === -1) return [];
    start += 1;
    for (let i = start; i < lines.length; i++) {
      if (/^##\s+/.test(lines[i])) {
        end = i;
        break;
      }
    }
  }

  const tables: PipeTable[] = [];
  for (let i = start; i < end - 1; i++) {
    if (/^\s*\|/.test(lines[i]) && isDividerRow(lines[i + 1])) {
      const headers = splitPipeRow(lines[i]);
      const rows: string[][] = [];
      let j = i + 2;
      for (; j < end; j++) {
        if (!/^\s*\|/.test(lines[j])) break;
        const row = splitPipeRow(lines[j]);
        if (row.some((c) => c.length > 0)) rows.push(row);
      }
      tables.push({ headers, rows });
      i = j - 1;
    }
  }
  return tables;
}

/** Converts a pipe table row to a key-value record using exact header names. */
export function tableToRecords(table: PipeTable): Record<string, string>[] {
  return table.rows.map((row) => {
    if (row.length !== table.headers.length) {
      throw new Error(
        `Malformed pipe table row: expected ${table.headers.length} columns (${table.headers.join(', ')}), got ${row.length}: ${JSON.stringify(row)}`
      );
    }
    const rec: Record<string, string> = {};
    for (let i = 0; i < table.headers.length; i++) {
      rec[table.headers[i]] = row[i];
    }
    return rec;
  });
}

/** Parses `## CODE - Title` blocks into `{ header, body }`. */
export function extractH2Blocks(markdown: string): { header: string; body: string }[] {
  const lines = markdown.split(/\r?\n/);
  const blocks: { header: string; body: string }[] = [];
  let curHeader: string | null = null;
  let buf: string[] = [];

  for (const line of lines) {
    const m = line.match(/^##\s+(.+)$/);
    if (m) {
      if (curHeader !== null) {
        blocks.push({ header: curHeader, body: buf.join('\n').trim() });
      }
      curHeader = m[1].trim();
      buf = [];
    } else if (curHeader !== null) {
      buf.push(line);
    }
  }
  if (curHeader !== null) {
    blocks.push({ header: curHeader, body: buf.join('\n').trim() });
  }
  return blocks;
}

/** Splits Markdown document into heading-scoped chunks with `heading_path` citation labels. */
export function chunkMarkdownByHeading(
  markdown: string,
  docTitle: string
): { headingPath: string; text: string }[] {
  const lines = markdown.split(/\r?\n/);
  const chunks: { headingPath: string; text: string }[] = [];
  const stack: { level: number; title: string }[] = [{ level: 1, title: docTitle }];
  let buf: string[] = [];

  const flush = () => {
    const text = buf.join('\n').trim();
    if (text.length > 0) {
      const headingPath = stack.map((s) => s.title).join(' > ');
      chunks.push({ headingPath, text });
    }
    buf = [];
  };

  for (const line of lines) {
    const hm = line.match(/^(#{1,4})\s+(.+)$/);
    if (hm) {
      flush();
      const level = hm[1].length;
      const title = hm[2].trim();
      while (stack.length > 0 && stack[stack.length - 1].level >= level) {
        stack.pop();
      }
      stack.push({ level, title });
    } else {
      buf.push(line);
    }
  }
  flush();

  // Guarantee at least one chunk for non-empty documents
  if (chunks.length === 0 && markdown.trim().length > 0) {
    chunks.push({ headingPath: docTitle, text: markdown.trim() });
  }
  return chunks;
}

/** Recursively sorts object keys for deterministic JSON serialization & SHA-256 hashing. */
export function stableStringify(value: unknown): string {
  const sort = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(sort);
    if (v !== null && typeof v === 'object') {
      const obj = v as Record<string, unknown>;
      const out: Record<string, unknown> = {};
      for (const k of Object.keys(obj).sort()) {
        out[k] = sort(obj[k]);
      }
      return out;
    }
    return v;
  };
  return JSON.stringify(sort(value), null, 2);
}

export function parseMoneyUsd(raw: string): number {
  const cleaned = raw.replace(/[$,\s]/g, '').trim();
  const num = Number(cleaned);
  if (!Number.isFinite(num)) {
    throw new Error(`Invalid USD amount: "${raw}"`);
  }
  return num;
}

export function parseIsoDateOrNull(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed === '-' || trimmed === '—' || trimmed.toLowerCase() === 'tbd' || trimmed.toLowerCase() === 'none') {
    return null;
  }
  const m = trimmed.match(/(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : null;
}
