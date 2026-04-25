export function Footer() {
  return (
    <footer
      data-testid="footer"
      className="w-full border-t border-outline-variant/40 bg-surface-container-lowest py-12"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-gutter font-body text-body-sm text-on-surface-variant md:grid-cols-3">
        <div className="md:col-span-1">
          <span className="mb-4 block font-h3 text-base font-semibold text-on-background">
            Plug-and-Play Editor
          </span>
          <p className="text-on-surface-variant">
            © {new Date().getFullYear()} Plug-and-Play Editor. Precision engineering for the web.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="mb-2 font-label text-label uppercase tracking-wider text-on-surface-variant">
            Resources
          </span>
          <a
            className="text-on-surface-variant transition-colors hover:text-on-background"
            href="https://www.npmjs.com/package/plug-and-play-editor"
            target="_blank"
            rel="noreferrer"
          >
            npm Package
          </a>
          <a
            className="text-on-surface-variant transition-colors hover:text-on-background"
            href="https://github.com/babbaranish/plug-and-play-editor"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>

        <div className="flex flex-col gap-2">
          <span className="mb-2 font-label text-label uppercase tracking-wider text-on-surface-variant">
            Legal
          </span>
          <a className="text-on-surface-variant transition-colors hover:text-on-background" href="#">
            Privacy
          </a>
          <a className="text-on-surface-variant transition-colors hover:text-on-background" href="#">
            Terms
          </a>
          <a className="text-on-surface-variant transition-colors hover:text-on-background" href="#">
            License (MIT)
          </a>
        </div>
      </div>
    </footer>
  );
}
