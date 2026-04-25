import { useState } from 'react';
import { Icon } from './Icon';

const INSTALL_CMD = 'npm i plug-and-play-editor';

export function Hero() {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable in some environments */
    }
  };

  return (
    <section
      data-testid="hero"
      className="relative mx-auto flex max-w-7xl flex-col items-center px-gutter pb-xl pt-[96px] text-center md:pt-[120px]"
    >
      <div
        className="mb-8 inline-flex animate-fade-up items-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-3 py-1 font-label text-label text-on-surface-variant"
        style={{ animationDelay: '40ms' }}
      >
        <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-primary"></span>
        v0.6 is now live
      </div>

      <h1
        className="mb-6 max-w-[820px] animate-fade-up font-h1 text-[40px] font-semibold leading-[1.1] tracking-[-0.03em] text-on-background drop-shadow-[0_4px_30px_rgba(173,198,255,0.15)] md:text-[64px]"
        style={{ animationDelay: '120ms' }}
      >
        The rich text editor that <br className="hidden md:block" />
        <span className="text-shimmer drop-shadow-[0_0_28px_rgba(208,188,255,0.35)]">just plugs in.</span>
      </h1>

      <p
        className="mb-10 max-w-[640px] animate-fade-up font-h3 text-h3 font-normal text-on-surface-variant"
        style={{ animationDelay: '220ms' }}
      >
        A lightweight, plugin-based contentEditable editor with zero runtime dependencies. Drop it into any
        React or Vanilla JS project in minutes.
      </p>

      <div
        className="mb-8 flex w-full animate-fade-up flex-col items-stretch justify-center gap-md sm:w-auto sm:flex-row sm:items-center"
        style={{ animationDelay: '320ms' }}
      >
        <a
          href="#demo"
          className="btn-press rounded-lg bg-primary px-lg py-sm font-label text-label text-on-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:brightness-110"
        >
          Try the Live Demo
        </a>
        <a
          href="https://www.npmjs.com/package/plug-and-play-editor"
          target="_blank"
          rel="noreferrer"
          className="btn-press rounded-lg border border-outline-variant bg-surface-container px-lg py-sm font-label text-label text-on-surface hover:bg-surface-container-high"
        >
          View on npm
        </a>
        <a
          href="https://github.com/babbaranish/plug-and-play-editor"
          target="_blank"
          rel="noreferrer"
          className="btn-press inline-flex items-center justify-center gap-2 rounded-lg border border-outline-variant bg-surface-container px-lg py-sm font-label text-label text-on-surface hover:bg-surface-container-high"
        >
          <Icon name="github" size={14} />
          GitHub
        </a>
        <button
          type="button"
          onClick={onCopy}
          aria-label={copied ? 'Copied install command' : 'Copy install command to clipboard'}
          className="btn-press group flex items-center justify-between gap-md rounded-lg border border-outline-variant bg-surface-container-lowest px-md py-sm hover:border-outline"
        >
          <span className="font-code text-code text-on-surface-variant">{INSTALL_CMD}</span>
          <Icon
            name={copied ? 'check' : 'content_copy'}
            size={16}
            className={
              'transition-all duration-300 ease-out-expo ' +
              (copied
                ? 'scale-110 text-primary'
                : 'text-on-surface-variant group-hover:text-primary')
            }
          />
        </button>
      </div>

      <p
        className="mb-xl animate-fade-up font-body-sm text-body-sm text-on-surface-variant"
        style={{ animationDelay: '420ms' }}
      >
        MIT licensed · Zero runtime dependencies · Fully typed
      </p>

      {/* Hero Visual Mockup */}
      <div
        className="relative mt-md w-full max-w-[920px] animate-scale-in"
        style={{ animationDelay: '500ms' }}
      >
        <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] animate-float transition-transform duration-700 ease-out-expo hover:[animation-play-state:paused] hover:rotate-0 hover:scale-[1.01]">
          {/* Fake window header */}
          <div className="flex h-10 items-center gap-2 border-b border-outline-variant bg-surface-container-lowest px-4">
            <div aria-hidden="true" className="h-3 w-3 rounded-full bg-outline-variant/50"></div>
            <div aria-hidden="true" className="h-3 w-3 rounded-full bg-outline-variant/50"></div>
            <div aria-hidden="true" className="h-3 w-3 rounded-full bg-outline-variant/50"></div>
            <div className="flex-1 text-center font-label text-[11px] text-on-surface-variant">
              editor-instance.tsx
            </div>
          </div>

          {/* Faux toolbar */}
          <div
            aria-hidden="true"
            className="flex flex-wrap items-center gap-4 border-b border-outline-variant bg-surface-container-lowest px-md py-sm text-on-surface-variant"
          >
            <div className="flex items-center gap-1">
              <Icon name="format_bold" size={18} className="rounded p-0.5" />
              <Icon name="format_italic" size={18} className="rounded p-0.5" />
              <Icon name="format_underlined" size={18} className="rounded p-0.5" />
            </div>
            <div className="h-4 w-px bg-outline-variant"></div>
            <div className="flex items-center gap-1">
              <Icon name="format_list_bulleted" size={18} className="rounded p-0.5" />
              <Icon name="format_list_numbered" size={18} className="rounded p-0.5" />
            </div>
            <div className="h-4 w-px bg-outline-variant"></div>
            <div className="flex items-center gap-1">
              <Icon name="data_object" size={18} className="rounded p-0.5 text-primary" />
              <Icon name="image" size={18} className="rounded p-0.5" />
            </div>
          </div>

          {/* Faux content */}
          <div className="relative min-h-[260px] p-lg text-left font-body text-body text-on-surface">
            <h2 className="mb-4 font-h2 text-h2">Welcome to your new workspace</h2>
            <p className="mb-4 text-on-surface-variant">
              Hi{' '}
              <span className="rounded border border-primary/30 bg-primary/20 px-1 font-code text-[12px] text-primary">
                {'{{first_name}}'}
              </span>
              , thanks for signing up! This editor supports seamless variable insertion and real-time
              validation.
            </p>
            <p className="flex items-center gap-1 text-on-surface-variant">
              Start typing to see it in action
              <span aria-hidden="true" className="ml-1 inline-block h-4 w-[2px] animate-caret bg-primary"></span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
