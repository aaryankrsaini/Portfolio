/* Line icons, drawn on a 24 grid and always decorative: the text or label
   beside them carries the meaning. */

const base = {
  viewBox: "0 0 24 24",
  width: 20,
  height: 20,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/** four corners around a pointer: "pick an element" */
export const PickIcon = () => (
  <svg {...base}>
    <path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3" />
    <path d="M11 11l10 4-4.4 1.6L15 21z" fill="currentColor" />
  </svg>
);

export const MailIcon = () => (
  <svg {...base}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

export const CopyIcon = () => (
  <svg {...base}>
    <rect x="8.5" y="8.5" width="12.5" height="12.5" rx="2.5" />
    <path d="M15.5 8.5V5A2.5 2.5 0 0 0 13 2.5H5A2.5 2.5 0 0 0 2.500 5v8A2.500 2.500 0 0 0 5 15.500h3.500" />
  </svg>
);

export const FileIcon = () => (
  <svg {...base}>
    <path d="M14 2.500H6.500a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8z" />
    <path d="M14 2.500V8h5.500M8.500 13h7M8.500 17h5" />
  </svg>
);

/** brand marks are filled shapes */
export const Mark = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** simple-icons no longer ships LinkedIn, so its mark is kept here */
export const LINKEDIN =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";
