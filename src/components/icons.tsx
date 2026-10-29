import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function IconBase({ size = 20, children, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const ArrowUpRight = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M7 17 17 7M7 7h10v10" />
  </IconBase>
);
export const ArrowRight = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </IconBase>
);
export const ArrowLeft = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M19 12H5M11 18l-6-6 6-6" />
  </IconBase>
);
export const ChevronDown = (props: IconProps) => (
  <IconBase {...props}>
    <path d="m6 9 6 6 6-6" />
  </IconBase>
);
export const Mail = (props: IconProps) => (
  <IconBase {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </IconBase>
);
export const Phone = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z" />
  </IconBase>
);
export const MapPin = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.5" />
  </IconBase>
);
export const Sun = (props: IconProps) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
  </IconBase>
);
export const Moon = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />
  </IconBase>
);
export const Menu = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </IconBase>
);
export const Close = (props: IconProps) => (
  <IconBase {...props}>
    <path d="m6 6 12 12M18 6 6 18" />
  </IconBase>
);
export const ExternalLink = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </IconBase>
);
export const Github = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.2.5S18 0 15 2a13.4 13.4 0 0 0-7 0C5 0 3.8.5 3.8.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.3 3.5 6.5 6.8 7A4.8 4.8 0 0 0 8 18v4M8 19c-3 .9-3-1.5-4-2" />
  </IconBase>
);
export const Linkedin = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </IconBase>
);
export const XIcon = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M4 4l16 16M20 4 4 20" />
  </IconBase>
);
export const WhatsApp = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 9.5 9.5 0 0 1-3.8-.9L3 21l1.8-5A8.5 8.5 0 1 1 21 11.5Z" />
    <path d="M8.2 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.5l.7 1.7c.1.3 0 .5-.2.7l-.7.8c-.2.2-.1.4 0 .6a7 7 0 0 0 3.3 2.8c.3.1.5.1.7-.1l.9-1.1c.2-.2.4-.3.7-.2l1.8.8c.3.1.5.3.5.5 0 .3-.2 1.4-.7 1.9-.5.6-1.5.9-2.4.7-1-.2-2.3-.6-4-1.5a10.5 10.5 0 0 1-3.6-4.3c-.4-1.1 0-2.5.4-2.9Z" />
  </IconBase>
);
export const Check = (props: IconProps) => (
  <IconBase {...props}>
    <path d="m5 12 4 4L19 6" />
  </IconBase>
);
export const Browser = (props: IconProps) => (
  <IconBase {...props}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
  </IconBase>
);
export const Card = (props: IconProps) => (
  <IconBase {...props}>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <path d="M2 10h20M6 15h4" />
  </IconBase>
);
export const Chat = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />
    <path d="M8 10h.01M12 10h.01M16 10h.01" />
  </IconBase>
);
export const Spark = (props: IconProps) => (
  <IconBase {...props}>
    <path d="m12 3-1.8 4.8L5 10l5.2 2.2L12 17l1.8-4.8L19 10l-5.2-2.2L12 3ZM5 16l-.7 1.8L2.5 18.5l1.8.7L5 21l.7-1.8 1.8-.7-1.8-.7L5 16ZM19 3l-.7 1.8-1.8.7 1.8.7L19 8l.7-1.8 1.8-.7-1.8-.7L19 3Z" />
  </IconBase>
);
export const Chart = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
  </IconBase>
);
export const Globe = (props: IconProps) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </IconBase>
);
export const Upload = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
  </IconBase>
);
export const Trash = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6" />
  </IconBase>
);
export const Edit = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
  </IconBase>
);
export const LogOut = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M10 17l5-5-5-5M15 12H3M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
  </IconBase>
);
export const Accessibility = (props: IconProps) => (
  <IconBase {...props}>
    <circle cx="12" cy="4" r="2" />
    <path d="M5 8h14M12 6v6M8 21l4-9 4 9M7 14l5-2 5 2" />
  </IconBase>
);
export const RotateCcw = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" />
  </IconBase>
);
export const Copy = (props: IconProps) => (
  <IconBase {...props}>
    <rect x="8" y="8" width="12" height="12" rx="2" />
    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
  </IconBase>
);
export const Terminal = (props: IconProps) => (
  <IconBase {...props}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="m7 9 3 3-3 3M13 15h4" />
  </IconBase>
);
export const Search = (props: IconProps) => (
  <IconBase {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4-4" />
  </IconBase>
);
export const Volume2 = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M11 5 6 9H2v6h4l5 4V5Z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
  </IconBase>
);
export const VolumeX = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M11 5 6 9H2v6h4l5 4V5Z" />
    <path d="m16 9 5 5M21 9l-5 5" />
  </IconBase>
);

export const serviceIcons: Record<
  string,
  (props: IconProps) => React.ReactNode
> = {
  browser: Browser,
  card: Card,
  chat: Chat,
  spark: Spark,
  chart: Chart,
  globe: Globe,
};
export const Instagram = (props: IconProps) => <IconBase {...props}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></IconBase>;
export const Facebook = (props: IconProps) => <IconBase {...props}><path d="M14 21v-8h3l.5-4H14V7c0-1 .3-2 2-2h2V2h-3c-3 0-5 2-5 5v2H7v4h3v8"/></IconBase>;
export const Eye = (props: IconProps) => <IconBase {...props}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></IconBase>;
export const EyeOff = (props: IconProps) => <IconBase {...props}><path d="m3 3 18 18M10.6 5.1A11 11 0 0 1 12 5c6.5 0 10 7 10 7a20 20 0 0 1-3 3.7M6.5 6.5A21 21 0 0 0 2 12s3.5 7 10 7c1.9 0 3.5-.6 5-1.5M10 10a3 3 0 0 0 4 4"/></IconBase>;
