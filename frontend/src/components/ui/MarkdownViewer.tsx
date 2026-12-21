import { useMemo } from 'react';
import DOMPurify from 'dompurify';

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatInline(escaped: string): string {
  // Inline code first
  let out = escaped.replace(
    /`([^`]+)`/g,
    '<code class="rounded-[4px] bg-section px-[4px] py-[1px] font-mono text-[13px] text-ink">$1</code>'
  );
  // Bold then italic
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-medium text-ink">$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  // Safe links (http/https only)
  out = out.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer" class="underline underline-offset-4 text-ink hover:text-secondary">$1</a>'
  );
  return out;
}

function markdownToHtml(md: string): string {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const html: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const buf: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        buf.push(escapeHtml(lines[i]));
        i += 1;
      }
      i += 1;
      html.push(
        `<pre class="overflow-x-auto rounded-control border border-solid border-border bg-section p-[var(--space-16)] font-mono text-[13px] leading-[20px] text-ink"><code>${buf.join('\n')}</code></pre>`
      );
      continue;
    }

    // Blank line
    if (!line.trim()) {
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^[-*_]{3,}\s*$/.test(line.trim())) {
      html.push('<hr class="my-[var(--space-16)] border-0 border-t border-solid border-border" />');
      i += 1;
      continue;
    }

    // Headings
    const headingMatch = /^(#{1,4})\s+(.*)$/.exec(line);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = formatInline(escapeHtml(headingMatch[2].trim()));
      const cls =
        level === 1
          ? 'font-h3 text-ink mt-[var(--space-16)]'
          : level === 2
          ? 'font-title-24 text-ink mt-[var(--space-16)]'
          : 'font-ui-16 font-medium text-ink mt-[var(--space-8)]';
      html.push(`<h${level} class="${cls}">${text}</h${level}>`);
      i += 1;
      continue;
    }

    // Markdown table
    if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]+\|?\s*$/.test(lines[i + 1])) {
      const splitRow = (row: string) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => formatInline(escapeHtml(c.trim())));
      const headers = splitRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      html.push(
        `<div class="w-full overflow-x-auto rounded-control border border-solid border-border"><table class="w-full border-collapse text-left"><thead class="bg-section"><tr>${headers
          .map(
            (h) =>
              `<th class="border-b border-solid border-border px-[12px] py-[8px] font-ui-12 uppercase tracking-[0.04em] text-secondary">${h}</th>`
          )
          .join('')}</tr></thead><tbody>${rows
          .map(
            (r) =>
              `<tr class="border-b border-solid border-border last:border-b-0">${r
                .map((c) => `<td class="px-[12px] py-[8px] font-ui-14 text-ink">${c}</td>`)
                .join('')}</tr>`
          )
          .join('')}</tbody></table></div>`
      );
      continue;
    }

    // Blockquote
    if (line.trim().startsWith('>')) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        buf.push(formatInline(escapeHtml(lines[i].trim().replace(/^>\s?/, ''))));
        i += 1;
      }
      html.push(
        `<blockquote class="border-l-2 border-solid border-border-input pl-[var(--space-16)] font-ui-14 text-secondary">${buf.join('<br />')}</blockquote>`
      );
      continue;
    }

    // Unordered list
    if (/^\s*[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        items.push(formatInline(escapeHtml(lines[i].replace(/^\s*[-*+]\s+/, ''))));
        i += 1;
      }
      html.push(
        `<ul class="list-disc space-y-[4px] pl-[20px] font-ui-14 text-ink">${items
          .map((item) => `<li>${item}</li>`)
          .join('')}</ul>`
      );
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(formatInline(escapeHtml(lines[i].replace(/^\s*\d+\.\s+/, ''))));
        i += 1;
      }
      html.push(
        `<ol class="list-decimal space-y-[4px] pl-[20px] font-ui-14 text-ink">${items
          .map((item) => `<li>${item}</li>`)
          .join('')}</ol>`
      );
      continue;
    }

    // Paragraph
    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('>') &&
      !/^\s*[-*+]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) {
      para.push(formatInline(escapeHtml(lines[i].trim())));
      i += 1;
    }
    html.push(`<p class="font-ui-14 leading-[22px] text-ink">${para.join(' ')}</p>`);
  }

  return html.join('\n');
}

/**
 * Sanitised Markdown viewer (DOMPurify). Zero raw HTML allowed; all styling bound to tokens.css.
 */
export function MarkdownViewer({ markdown }: { markdown: string }) {
  const safeHtml = useMemo(() => {
    const raw = markdownToHtml(markdown);
    return DOMPurify.sanitize(raw, {
      ALLOWED_TAGS: [
        'h1', 'h2', 'h3', 'h4', 'p', 'br', 'hr',
        'ul', 'ol', 'li', 'blockquote',
        'pre', 'code', 'strong', 'em', 'a',
        'div', 'table', 'thead', 'tbody', 'tr', 'th', 'td',
      ],
      ALLOWED_ATTR: ['class', 'href', 'target', 'rel'],
    });
  }, [markdown]);

  return (
    <div
      className="flex w-full flex-col gap-[12px] break-words"
      // Safe: escaped first, then sanitised via DOMPurify with strict allow-list
      dangerouslySetInnerHTML={{ __html: safeHtml }}
    />
  );
}
