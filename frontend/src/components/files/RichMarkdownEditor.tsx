import { useState } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableHeader from '@tiptap/extension-table-header';
import TableCell from '@tiptap/extension-table-cell';
import { Markdown } from 'tiptap-markdown';
import {
  Bold,
  Code,
  Heading2,
  Heading3,
  Italic,
  Link2,
  List,
  ListOrdered,
  Table2,
} from 'lucide-react';
import { Button, TextareaField } from '../ui';

interface MarkdownStorage {
  markdown?: { getMarkdown?: () => string };
}

/**
 * TipTap Markdown rich-text editor (Step 9C, D-130).
 * Supports headings, lists, tables, links, code blocks, and round-trips Markdown via tiptap-markdown.
 * Includes an explicit "Edit as Markdown" toggle fallback.
 */
export function RichMarkdownEditor({
  value,
  onChange,
  label = 'Content',
}: {
  value: string;
  onChange: (nextMarkdown: string) => void;
  label?: string;
}) {
  const [rawMode, setRawMode] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({ openOnClick: false, autolink: true }),
      Table.configure({ resizable: false }),
      TableRow,
      TableHeader,
      TableCell,
      Markdown.configure({
        html: false,
        tightLists: true,
        breaks: false,
        transformPastedText: true,
        transformCopiedText: true,
      }),
    ],
    content: value,
    editorProps: {
      attributes: {
        role: 'textbox',
        'aria-multiline': 'true',
        'aria-label': label,
        class:
          'min-h-[240px] max-h-[420px] overflow-y-auto px-[14px] py-[12px] font-ui-14 leading-[22px] text-ink outline-none focus-visible:ring-2 focus-visible:ring-ink',
      },
    },
    onUpdate: ({ editor: ed }) => {
      const storage = ed.storage as unknown as MarkdownStorage;
      const md = storage.markdown?.getMarkdown?.();
      if (typeof md === 'string') {
        onChange(md);
      }
    },
  });

  const handleToggleRaw = () => {
    if (rawMode && editor) {
      editor.commands.setContent(value, false);
    }
    setRawMode((prev) => !prev);
  };

  const handleInsertLink = () => {
    if (!editor) return;
    const url = window.prompt('Enter https:// URL');
    if (!url || !/^https:\/\//i.test(url.trim())) return;
    editor.chain().focus().extendMarkRange('link').setLink({ href: url.trim() }).run();
  };

  return (
    <div className="flex w-full flex-col gap-[8px]">
      <div className="flex flex-wrap items-center justify-between gap-[8px]">
        <span className="font-ui text-[16px] font-medium leading-[24px] text-ink">
          {label} <span className="text-danger-text">*</span>
        </span>
        <Button variant="ghost" size="s" onClick={handleToggleRaw}>
          {rawMode ? 'Edit with rich editor' : 'Edit as Markdown'}
        </Button>
      </div>

      {rawMode ? (
        <TextareaField
          id="editor-raw-markdown"
          aria-label={label}
          rows={12}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <div className="overflow-hidden rounded-control border border-solid border-border-input bg-page">
          <div
            role="toolbar"
            aria-label="Formatting toolbar"
            className="flex flex-wrap items-center gap-[4px] border-b border-solid border-border bg-section p-[6px]"
          >
            <button
              type="button"
              aria-label="Heading 2"
              onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
              className={`inline-flex size-[32px] items-center justify-center rounded-control text-ink hover:bg-hover ${editor?.isActive('heading', { level: 2 }) ? 'bg-hover font-semibold' : ''}`}
            >
              <Heading2 size={15} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Heading 3"
              onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}
              className={`inline-flex size-[32px] items-center justify-center rounded-control text-ink hover:bg-hover ${editor?.isActive('heading', { level: 3 }) ? 'bg-hover font-semibold' : ''}`}
            >
              <Heading3 size={15} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Bold"
              onClick={() => editor?.chain().focus().toggleBold().run()}
              className={`inline-flex size-[32px] items-center justify-center rounded-control text-ink hover:bg-hover ${editor?.isActive('bold') ? 'bg-hover font-semibold' : ''}`}
            >
              <Bold size={15} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Italic"
              onClick={() => editor?.chain().focus().toggleItalic().run()}
              className={`inline-flex size-[32px] items-center justify-center rounded-control text-ink hover:bg-hover ${editor?.isActive('italic') ? 'bg-hover font-semibold' : ''}`}
            >
              <Italic size={15} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Bullet list"
              onClick={() => editor?.chain().focus().toggleBulletList().run()}
              className={`inline-flex size-[32px] items-center justify-center rounded-control text-ink hover:bg-hover ${editor?.isActive('bulletList') ? 'bg-hover font-semibold' : ''}`}
            >
              <List size={15} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Ordered list"
              onClick={() => editor?.chain().focus().toggleOrderedList().run()}
              className={`inline-flex size-[32px] items-center justify-center rounded-control text-ink hover:bg-hover ${editor?.isActive('orderedList') ? 'bg-hover font-semibold' : ''}`}
            >
              <ListOrdered size={15} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Code block"
              onClick={() => editor?.chain().focus().toggleCodeBlock().run()}
              className={`inline-flex size-[32px] items-center justify-center rounded-control text-ink hover:bg-hover ${editor?.isActive('codeBlock') ? 'bg-hover font-semibold' : ''}`}
            >
              <Code size={15} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Insert table"
              onClick={() =>
                editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
              }
              className="inline-flex size-[32px] items-center justify-center rounded-control text-ink hover:bg-hover"
            >
              <Table2 size={15} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Insert link"
              onClick={handleInsertLink}
              className="inline-flex size-[32px] items-center justify-center rounded-control text-ink hover:bg-hover"
            >
              <Link2 size={15} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
          <div className="tiptap-editor-content">
            <EditorContent editor={editor} />
          </div>
        </div>
      )}
    </div>
  );
}
