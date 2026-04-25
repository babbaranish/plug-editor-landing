import { useReveal } from '../lib/useReveal';
import { Icon, type IconName } from './Icon';

interface Feature {
  icon: IconName;
  title: string;
  description: string;
  accent: 'primary' | 'secondary' | 'tertiary';
}

const FEATURES: Feature[] = [
  {
    icon: 'format_shapes',
    title: 'Rich Formatting',
    description: 'Bold, italic, lists, headings, blockquotes, code blocks, and tables — all out of the box.',
    accent: 'primary',
  },
  {
    icon: 'data_object',
    title: 'Custom Tokens',
    description: 'Inject dynamic data like {{first_name}} with protected, sanitized token nodes.',
    accent: 'secondary',
  },
  {
    icon: 'preview',
    title: 'Live Preview',
    description: 'Instantly serialize HTML, parse to a structured Doc, or replace tokens for previewing.',
    accent: 'tertiary',
  },
  {
    icon: 'smart_button',
    title: 'CTA Builder',
    description: 'Embed CTA buttons, images with drag-resize handles, and video embeds via modal forms.',
    accent: 'primary',
  },
  {
    icon: 'extension',
    title: 'Plugin Architecture',
    description: 'Every feature ships as a tree-shakable plugin. Bundle only what you actually use.',
    accent: 'secondary',
  },
  {
    icon: 'history',
    title: 'Transform System',
    description: 'Undo/redo backed by a 14-variant Transform ADT with pure apply + invert semantics.',
    accent: 'tertiary',
  },
  {
    icon: 'alternate_email',
    title: 'Mentions',
    description: '@-mentions with built-in debounced async lookup or static user lists.',
    accent: 'primary',
  },
  {
    icon: 'search',
    title: 'Find & Replace',
    description: 'Live highlighting search panel with Ctrl+F shortcut and word-count status bar.',
    accent: 'secondary',
  },
];

const accentBg: Record<Feature['accent'], string> = {
  primary: 'bg-primary/5 group-hover:bg-primary/15',
  secondary: 'bg-secondary/5 group-hover:bg-secondary/15',
  tertiary: 'bg-tertiary/5 group-hover:bg-tertiary/15',
};

const accentText: Record<Feature['accent'], string> = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  tertiary: 'text-tertiary',
};

export function Features() {
  const [headingRef, headingVisible] = useReveal<HTMLDivElement>();

  return (
    <section
      id="features"
      data-testid="features"
      className="mx-auto max-w-7xl px-gutter py-margin-page"
    >
      <div
        ref={headingRef}
        className={'reveal mb-xl text-center ' + (headingVisible ? 'is-visible' : '')}
      >
        <h2 className="mb-sm font-h2 text-h2 text-on-background md:text-[32px]">
          Everything you need. Nothing you don't.
        </h2>
        <p className="font-body text-body text-on-surface-variant">
          Modular architecture means you only bundle what you use.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature, i) => (
          <FeatureCard key={feature.title} feature={feature} index={i} />
        ))}
      </div>
    </section>
  );
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const [ref, visible] = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={
        'reveal group relative overflow-hidden rounded-xl border border-outline-variant bg-surface p-lg transition-all duration-500 ease-out-expo hover:-translate-y-[3px] hover:border-outline hover:shadow-[0_12px_30px_-12px_rgba(0,0,0,0.6)] ' +
        (visible ? 'is-visible' : '')
      }
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-full blur-2xl transition-all duration-500 ease-out-expo group-hover:h-40 group-hover:w-40 ${accentBg[feature.accent]}`}
      ></div>
      <Icon
        name={feature.icon}
        size={28}
        className={`mb-4 block transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:scale-110 ${accentText[feature.accent]}`}
      />
      <h3 className="mb-xs font-h3 text-h3 text-on-surface">{feature.title}</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant">{feature.description}</p>
    </div>
  );
}
