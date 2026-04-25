import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PlayEditor, type PlayEditorRef } from 'plug-and-play-editor/react';
import 'plug-and-play-editor/style.css';
import { useReveal } from '../lib/useReveal';

const PRESETS = {
  email: {
    label: 'Email Template',
    html: `<h2>Hello {{first_name}},</h2>
<p>Thanks for signing up to <strong>Plug-and-Play Editor</strong>! This is a live instance of the editor — try selecting text, using the toolbar, or inserting a token.</p>
<p>Need help? <a href="https://www.npmjs.com/package/plug-and-play-editor">Check the docs</a>.</p>`,
  },
  blog: {
    label: 'Blog Post',
    html: `<h2>Building plugin-based UIs</h2>
<p>The editor ships as a small <code>contentEditable</code> core plus a registry of plugins. Each plugin registers toolbar buttons during <code>init()</code> and cleans up via <code>onDestroy()</code>.</p>
<ul><li>Zero runtime dependencies</li><li>Tree-shakable plugin exports</li><li>Structured Doc + Transform model</li></ul>`,
  },
} as const;

type PresetKey = keyof typeof PRESETS;

function prettyHtml(input: string): string {
  const blockTags = ['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'blockquote', 'pre'];
  let out = input;
  for (const tag of blockTags) {
    out = out.replace(new RegExp(`</${tag}>`, 'g'), `</${tag}>\n`);
  }
  return out.trim();
}

/**
 * Tokenize HTML source into React nodes for safe display.
 * Splits on tags and {{tokens}}; never mounts the source as HTML.
 */
function highlightHtml(src: string): ReactNode[] {
  const parts = src.split(/(<\/?[a-zA-Z][^>]*>|\{\{[^}]+\}\})/g);
  return parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith('<')) {
      return (
        <span key={i} className="text-secondary">
          {part}
        </span>
      );
    }
    if (part.startsWith('{{') && part.endsWith('}}')) {
      return (
        <span key={i} className="text-primary">
          {part}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

/**
 * Map of guesses for what each unlabeled toolbar control is, based on the
 * surrounding label text the editor renders. Used to add aria-label/title
 * attributes after the editor mounts so Lighthouse a11y audits pass.
 */
const CONTROL_LABEL_HINTS: Array<{ match: RegExp; label: string }> = [
  { match: /paragraph|heading/i, label: 'Block format' },
  { match: /size/i, label: 'Font size' },
  { match: /font.*family|family/i, label: 'Font family' },
  { match: /spacing|line.?height/i, label: 'Line spacing' },
];

function labelEditorControls(root: HTMLElement) {
  const controls = root.querySelectorAll<HTMLElement>(
    'select:not([aria-label]):not([aria-labelledby]), input:not([aria-label]):not([aria-labelledby]):not([type="hidden"])',
  );
  controls.forEach((el) => {
    // Skip the underlying hidden textarea Editor wraps.
    if (el.tagName === 'TEXTAREA') return;

    // Look for a sibling label or visible text in the parent chip.
    const parent = el.closest('label, .play-editor-toolbar > *');
    const text = (parent?.textContent ?? el.getAttribute('placeholder') ?? '').trim();

    let label = text;
    if (!label) {
      const hint = CONTROL_LABEL_HINTS.find((h) => h.match.test(el.outerHTML));
      label = hint?.label ?? 'Editor option';
    }
    el.setAttribute('aria-label', label);
    if (!el.getAttribute('title')) el.setAttribute('title', label);
  });
}

export function LiveDemo() {
  const [preset, setPreset] = useState<PresetKey>('email');
  const [html, setHtml] = useState<string>(PRESETS.email.html);
  const editorRef = useRef<PlayEditorRef>(null);
  const editorShellRef = useRef<HTMLDivElement>(null);
  const [headingRef, headingVisible] = useReveal<HTMLDivElement>();
  const [editorPanelRef, editorPanelVisible] = useReveal<HTMLDivElement>();
  const [outputPanelRef, outputPanelVisible] = useReveal<HTMLDivElement>();

  // After the editor mounts, walk its toolbar and add aria-labels to any
  // selects/inputs the package doesn't already label. Re-runs on preset switch
  // in case the toolbar re-renders. Idempotent.
  useEffect(() => {
    const shell = editorShellRef.current;
    if (!shell) return;

    // The editor mounts asynchronously inside lazy + Suspense; poll briefly.
    let attempts = 0;
    const interval = window.setInterval(() => {
      attempts += 1;
      const toolbar = shell.querySelector<HTMLElement>('.play-editor-toolbar');
      if (toolbar) {
        labelEditorControls(toolbar);
        window.clearInterval(interval);
      } else if (attempts > 20) {
        window.clearInterval(interval);
      }
    }, 100);

    return () => window.clearInterval(interval);
  }, [preset]);

  const switchPreset = (next: PresetKey) => {
    setPreset(next);
    const nextHtml = PRESETS[next].html;
    setHtml(nextHtml);
    editorRef.current?.setContent(nextHtml);
  };

  return (
    <section
      id="demo"
      data-testid="live-demo"
      className="border-y border-outline-variant bg-surface/50 py-margin-page backdrop-blur-sm"
    >
      <div className="mx-auto max-w-7xl px-gutter">
        <div
          ref={headingRef}
          className={'reveal mb-xl text-center ' + (headingVisible ? 'is-visible' : '')}
        >
          <h2 className="mb-sm font-h2 text-h2 text-on-background md:text-[32px]">
            Try it. Right here.
          </h2>
          <p className="font-body text-body text-on-surface-variant">
            A real <code className="font-code text-code text-primary">PlayEditor</code> instance —
            type, format, and watch the HTML update live.
          </p>
        </div>

        <div className="flex h-auto flex-col gap-gutter lg:h-[540px] lg:flex-row">
          {/* Editor side */}
          <div
            ref={(node) => {
              editorShellRef.current = node;
              editorPanelRef.current = node;
            }}
            className={
              'demo-editor-shell reveal flex w-full flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface shadow-sm lg:w-[60%] ' +
              (editorPanelVisible ? 'is-visible' : '')
            }
          >
            <div className="flex h-12 items-center justify-between border-b border-outline-variant bg-surface-container-lowest px-4">
              <div
                className="relative flex gap-1 rounded-lg border border-outline-variant/60 bg-surface-container/40 p-1"
                role="tablist"
                aria-label="Demo presets"
              >
                {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={preset === key}
                    onClick={() => switchPreset(key)}
                    className={
                      'relative z-10 rounded px-3 py-1 font-label text-[11px] transition-colors duration-300 ease-out-expo ' +
                      (preset === key
                        ? 'text-on-surface'
                        : 'text-on-surface-variant hover:text-on-surface')
                    }
                  >
                    {preset === key && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded border border-outline-variant bg-surface-container-high transition-all duration-300 ease-out-expo motion-reduce:transition-none"
                      />
                    )}
                    {PRESETS[key].label}
                  </button>
                ))}
              </div>
              <span className="font-code text-[11px] text-on-surface-variant">Interactive Demo</span>
            </div>

            <div className="flex-1 overflow-hidden">
              <PlayEditor
                ref={editorRef}
                defaultValue={PRESETS.email.html}
                onChange={setHtml}
                minHeight={360}
              />
            </div>
          </div>

          {/* Output side */}
          <div
            ref={outputPanelRef}
            className={
              'reveal flex w-full flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface-container-highest lg:w-[40%] ' +
              (outputPanelVisible ? 'is-visible' : '')
            }
            style={{ transitionDelay: '120ms' }}
          >
            <div className="flex h-12 items-center justify-between border-b border-outline-variant bg-surface-container-highest px-4">
              <span className="font-label text-label text-on-surface-variant">HTML Output</span>
              <span className="font-code text-[11px] text-on-surface-variant">{html.length} chars</span>
            </div>
            <pre
              data-testid="html-output"
              className="flex-1 overflow-auto whitespace-pre-wrap break-words bg-surface-container-lowest p-md font-code text-code text-on-surface-variant"
            >
              <code>{highlightHtml(prettyHtml(html))}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
