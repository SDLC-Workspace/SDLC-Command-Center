/**
 * Pure deterministic Markdown heading chunker shared by Step 4 seed parser and Step 7B
 * POST /api/v1/artifacts/:id/versions so document_chunks stay aligned for Postgres FTS.
 */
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

  if (chunks.length === 0 && markdown.trim().length > 0) {
    chunks.push({ headingPath: docTitle, text: markdown.trim() });
  }
  return chunks;
}
