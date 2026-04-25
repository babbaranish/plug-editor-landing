import { lazy, Suspense } from 'react';
import { TopNav } from './components/TopNav';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Footer } from './components/Footer';

// Code-split the heavy editor + its plugins; reduces initial JS by ~half.
const LiveDemo = lazy(() => import('./components/LiveDemo').then((m) => ({ default: m.LiveDemo })));

function DemoFallback() {
  return (
    <section
      id="demo"
      data-testid="live-demo"
      className="border-y border-outline-variant bg-surface/50 py-margin-page backdrop-blur-sm"
    >
      <div className="mx-auto max-w-7xl px-gutter">
        <div className="mb-xl text-center">
          <h2 className="mb-sm font-h2 text-h2 text-on-background md:text-[32px]">
            Try it. Right here.
          </h2>
          <p className="font-body text-body text-on-surface-variant">Loading editor…</p>
        </div>
        <div
          aria-hidden="true"
          className="h-[480px] animate-pulse rounded-xl border border-outline-variant bg-surface-container/40"
        />
      </div>
    </section>
  );
}

export function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-on-background">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      {/* Layered ambient backdrop — vignette + dot grid + radial spotlight + glows */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-25" />
        <div className="absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(173,198,255,0.18),transparent_70%)]" />
        <div className="absolute left-1/2 top-[180px] h-[520px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(173,198,255,0.22),rgba(173,198,255,0.08)_40%,transparent_75%)] blur-2xl animate-glow-pulse" />
        <div className="absolute -right-40 top-[40vh] h-[360px] w-[360px] rounded-full bg-secondary/10 blur-[100px]" />
        <div className="absolute inset-x-0 bottom-0 h-[300px] bg-gradient-to-t from-background to-transparent" />
        <div className="absolute inset-x-0 top-0 h-[140px] bg-gradient-to-b from-background/90 via-background/60 to-transparent" />
      </div>

      <TopNav />
      <main id="main">
        <Hero />
        <Features />
        <Suspense fallback={<DemoFallback />}>
          <LiveDemo />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
