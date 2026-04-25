import type { SVGProps, ReactElement } from 'react';

export type IconName =
  | 'logo'
  | 'data_object'
  | 'format_bold'
  | 'format_italic'
  | 'format_underlined'
  | 'format_list_bulleted'
  | 'format_list_numbered'
  | 'image'
  | 'content_copy'
  | 'check'
  | 'format_shapes'
  | 'preview'
  | 'smart_button'
  | 'extension'
  | 'history'
  | 'alternate_email'
  | 'search'
  | 'menu'
  | 'close'
  | 'github';

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number | string;
  /** When true, the icon is decorative and gets aria-hidden. Default true. */
  decorative?: boolean;
  /** Required when decorative=false: visible label for screen readers. */
  label?: string;
}

const PATHS: Record<IconName, ReactElement> = {
  logo: (
    <>
      <path d="M9 3 4 12l5 9" />
      <path d="m15 3 5 9-5 9" />
    </>
  ),
  data_object: (
    <>
      <path d="M8 3a4 4 0 0 0-4 4v3a3 3 0 0 1-3 3v0a3 3 0 0 1 3 3v3a4 4 0 0 0 4 4" />
      <path d="M16 3a4 4 0 0 1 4 4v3a3 3 0 0 0 3 3v0a3 3 0 0 0-3 3v3a4 4 0 0 1-4 4" />
    </>
  ),
  format_bold: (
    <>
      <path d="M7 4h6.5a3.5 3.5 0 0 1 0 7H7z" />
      <path d="M7 11h7.5a3.5 3.5 0 0 1 0 7H7z" />
    </>
  ),
  format_italic: (
    <>
      <line x1="19" y1="4" x2="10" y2="4" />
      <line x1="14" y1="20" x2="5" y2="20" />
      <line x1="15" y1="4" x2="9" y2="20" />
    </>
  ),
  format_underlined: (
    <>
      <path d="M7 4v8a5 5 0 0 0 10 0V4" />
      <line x1="5" y1="20" x2="19" y2="20" />
    </>
  ),
  format_list_bulleted: (
    <>
      <line x1="9" y1="6" x2="20" y2="6" />
      <line x1="9" y1="12" x2="20" y2="12" />
      <line x1="9" y1="18" x2="20" y2="18" />
      <circle cx="5" cy="6" r="1.2" />
      <circle cx="5" cy="12" r="1.2" />
      <circle cx="5" cy="18" r="1.2" />
    </>
  ),
  format_list_numbered: (
    <>
      <line x1="10" y1="6" x2="20" y2="6" />
      <line x1="10" y1="12" x2="20" y2="12" />
      <line x1="10" y1="18" x2="20" y2="18" />
      <path d="M4 6h2v0M5 4v4" />
      <path d="M4 11h3v1l-2 2h2v1H4" />
      <path d="M4 17h3M4 19h3" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="1.5" />
      <path d="m4 18 5-5 4 4 3-3 4 4" />
    </>
  ),
  content_copy: (
    <>
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </>
  ),
  check: (
    <>
      <path d="M5 12.5 10 17.5 19 7" />
    </>
  ),
  format_shapes: (
    <>
      <rect x="3" y="3" width="6" height="6" rx="1" />
      <rect x="15" y="15" width="6" height="6" rx="1" />
      <path d="M9 6h12M3 18h12" />
      <path d="M6 9v9" />
    </>
  ),
  preview: (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  smart_button: (
    <>
      <rect x="2" y="7" width="20" height="10" rx="3" />
      <path d="M12 2v2M12 20v2M5 4l1 1M19 4l-1 1" />
    </>
  ),
  extension: (
    <>
      <path d="M14 4a2 2 0 1 0-4 0H6a2 2 0 0 0-2 2v4a2 2 0 1 1 0 4v4a2 2 0 0 0 2 2h4a2 2 0 1 1 4 0h4a2 2 0 0 0 2-2v-4a2 2 0 1 0 0-4V6a2 2 0 0 0-2-2z" />
    </>
  ),
  history: (
    <>
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v5h5" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  alternate_email: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <line x1="20" y1="20" x2="16.5" y2="16.5" />
    </>
  ),
  menu: (
    <>
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="18" x2="20" y2="18" />
    </>
  ),
  close: (
    <>
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </>
  ),
  github: (
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.92.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z" />
  ),
};

const FILLED_ICONS = new Set<IconName>(['github', 'extension']);

export function Icon({ name, size = 20, decorative = true, label, ...rest }: IconProps) {
  const a11yProps = decorative
    ? { 'aria-hidden': true }
    : { role: 'img', 'aria-label': label };

  const isFilled = FILLED_ICONS.has(name);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isFilled ? 'currentColor' : 'none'}
      stroke={isFilled ? 'none' : 'currentColor'}
      strokeWidth={isFilled ? 0 : 1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...a11yProps}
      {...rest}
    >
      {PATHS[name]}
    </svg>
  );
}
