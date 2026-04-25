import { useEffect, useState } from 'react';
import { Icon } from './Icon';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Live Demo', href: '#demo' },
  { label: 'Documentation', href: 'https://www.npmjs.com/package/plug-and-play-editor' },
];

export function TopNav() {
  const [active, setActive] = useState('Features');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      data-testid="top-nav"
      aria-label="Primary"
      className={
        'sticky top-0 z-50 w-full transition-[background-color,border-color,backdrop-filter,box-shadow] duration-300 ease-out-expo ' +
        (scrolled
          ? 'border-b border-outline-variant/40 bg-background/80 backdrop-blur-md shadow-[0_4px_24px_-12px_rgba(0,0,0,0.6)]'
          : 'border-b border-transparent bg-background/40 backdrop-blur-sm')
      }
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-gutter">
        <a
          href="#"
          aria-label="Plug-and-Play Editor home"
          className="group flex items-center gap-2 text-lg font-semibold tracking-tight text-on-background transition-transform duration-300 hover:-translate-y-px"
        >
          <Icon
            name="data_object"
            size={20}
            className="text-primary transition-transform duration-500 ease-out-expo group-hover:rotate-12"
          />
          Plug-and-Play Editor
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setActive(link.label)}
              className={
                'relative pb-1 transition-colors duration-200 ' +
                (active === link.label
                  ? 'font-medium text-on-background'
                  : 'text-on-surface-variant hover:text-on-background')
              }
            >
              {link.label}
              <span
                aria-hidden="true"
                className={
                  'absolute -bottom-px left-0 h-px w-full origin-left bg-primary transition-transform duration-300 ease-out-expo ' +
                  (active === link.label ? 'scale-x-100' : 'scale-x-0')
                }
              />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/babbaranish/plug-and-play-editor"
            target="_blank"
            rel="noreferrer"
            aria-label="View source on GitHub"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-outline-variant/60 bg-surface-container/40 text-on-surface-variant transition-all hover:border-outline hover:bg-surface-container hover:text-on-background md:inline-flex"
          >
            <Icon name="github" size={16} />
          </a>
          <a
            href="#demo"
            className="btn-press rounded-lg bg-primary px-4 py-2 font-label text-label text-on-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:brightness-110"
          >
            Get Started
          </a>
          <button
            type="button"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="text-on-surface-variant transition-colors hover:text-on-background md:hidden"
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={
          'overflow-hidden border-t border-outline-variant/40 bg-background/95 transition-[max-height,opacity] duration-400 ease-out-expo md:hidden ' +
          (open ? 'max-h-80 opacity-100' : 'pointer-events-none max-h-0 opacity-0')
        }
      >
        <div className="flex flex-col px-gutter py-md">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                setActive(link.label);
                setOpen(false);
              }}
              className="py-2 text-on-surface-variant transition-colors hover:text-on-background"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
