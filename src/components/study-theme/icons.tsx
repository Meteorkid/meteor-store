import type { ReactNode } from 'react';

export type WorkbenchIconName =
  | 'book' | 'code' | 'language' | 'pen' | 'cap' | 'sun' | 'box' | 'compass'
  | 'scale' | 'doc' | 'chart' | 'globe' | 'user' | 'spark' | 'arrow'
  | 'mic' | 'calendar' | 'message' | 'folder' | 'layers' | 'flag'
  | 'search' | 'palette' | 'grid'
  | 'sliders' | 'moon' | 'monitor' | 'chevronUp' | 'chevronDown'
  | 'eye' | 'eyeOff' | 'pin' | 'rotateCcw' | 'close' | 'grip' | 'check' | 'more'
  | 'music' | 'sidebar' | 'chevronRight' | 'shield' | 'tv';

const PATHS: Record<WorkbenchIconName, ReactNode> = {
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21V5.5Z" /><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" /><path d="M8 7.5h8M8 11h5" /></>,
  code: <><path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.2 5.5l-2.4 13" /></>,
  language: <><path d="M4 6h9M8.5 4v2M6 6c.4 3.6 2.7 6.6 6 8.4M11 6c-.5 3.4-2.7 6.4-6 8.2" /><path d="m13.5 19 3.2-8 3.3 8M14.7 16.2h4.2" /></>,
  pen: <><path d="M4 20c.7-3.2 2.2-5 4.5-6.5L18 5l-2-2-9.5 9.5C5 14.8 4 17 4 20Z" /><path d="m14.5 6.5 3 3" /></>,
  cap: <><path d="m3 9.5 9-4.5 9 4.5-9 4.5-9-4.5Z" /><path d="M7 12v4.2c2.8 2.2 7.2 2.2 10 0V12M21 9.5v5" /></>,
  sun: <><circle cx="12" cy="12" r="3.6" /><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6" /></>,
  box: <><path d="m12 3 8 4.2v9.6L12 21l-8-4.2V7.2L12 3Z" /><path d="m4.4 7.4 7.6 4 7.6-4M12 11.4V21" /></>,
  compass: <><circle cx="12" cy="12" r="8.5" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>,
  scale: <><path d="M12 4v16M6 20h12M5 7h14M7 7l-3 6a3.2 3.2 0 0 0 6 0L7 7ZM17 7l-3 6a3.2 3.2 0 0 0 6 0l-3-6Z" /></>,
  doc: <><path d="M6 3h8l4 4v14H6V3Z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>,
  chart: <><path d="M4 20V4M4 20h16" /><path d="m7.5 15 3.2-4 3 2.4L18 7.5" /></>,
  globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.3 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.3-3.6-8.5S9.6 5.9 12 3.5Z" /></>,
  user: <><circle cx="12" cy="8" r="3.6" /><path d="M4.5 20c.7-3.6 3.6-5.6 7.5-5.6s6.8 2 7.5 5.6" /></>,
  spark: <><path d="m12 3 1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3Z" /><path d="m18.5 16 .7 2.1 1.8.9-1.8.9-.7 2.1-.7-2.1-1.8-.9 1.8-.9.7-2.1Z" /></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  mic: <><rect x="9" y="3.5" width="6" height="11" rx="3" /><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5M8.5 20.5h7" /></>,
  calendar: <><rect x="4" y="5" width="16" height="15" rx="2.5" /><path d="M4 10h16M8 3v4M16 3v4" /></>,
  message: <><path d="M4 5h16v11H9l-5 4V5Z" /><path d="M8 9h8M8 12h5" /></>,
  folder: <><path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h4l2 2.5h6A2.5 2.5 0 0 1 20.5 10v7A2.5 2.5 0 0 1 18 19.5H6A2.5 2.5 0 0 1 3.5 17V7.5Z" /></>,
  layers: <><path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" /><path d="m4.5 11.5 7.5 4 7.5-4M4.5 15.5l7.5 4 7.5-4" /></>,
  flag: <><path d="M6 21V4M6 5h11l-2.2 4L17 13H6" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.6" /><path d="m15.8 15.8 4.4 4.4" /></>,
  palette: <><path d="M12 3a9 9 0 1 0 0 18h1.6a2 2 0 0 0 1.6-3.2 1.7 1.7 0 0 1 1.4-2.7H18a3 3 0 0 0 3-3.1A9 9 0 0 0 12 3Z" /><circle cx="7.8" cy="11.6" r="1" /><circle cx="10.6" cy="7.6" r="1" /><circle cx="14.8" cy="8.1" r="1" /></>,
  grid: <><rect x="4" y="4" width="6.5" height="6.5" rx="1.8" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8" /></>,
  sliders: <><path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12M20 17h0" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="17" r="2" /></>,
  moon: <><path d="M19.5 14.2A7.5 7.5 0 0 1 9.8 4.5a7.5 7.5 0 1 0 9.7 9.7Z" /></>,
  monitor: <><rect x="3" y="4.5" width="18" height="12.5" rx="2.2" /><path d="M8.5 20.5h7M12 17v3.5" /></>,
  chevronUp: <><path d="m6 15 6-6 6 6" /></>,
  chevronDown: <><path d="m6 9 6 6 6-6" /></>,
  eye: <><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" /><circle cx="12" cy="12" r="2.6" /></>,
  eyeOff: <><path d="m3 3 18 18" /><path d="M10.6 6.2A9.8 9.8 0 0 1 12 6c6 0 9.5 6 9.5 6a16.7 16.7 0 0 1-3.2 3.8M6.7 6.8A16.8 16.8 0 0 0 2.5 12s3.5 6 9.5 6c1.5 0 2.8-.4 4-.9" /></>,
  pin: <><path d="M12 17v5M8.5 4h7l-1 5 2.5 3.5h-10L9.5 9l-1-5Z" /></>,
  rotateCcw: <><path d="M4 12a8 8 0 1 0 2.3-5.6L4 8.7" /><path d="M4 4v4.7h4.7" /></>,
  close: <><path d="M6 6l12 12M18 6 6 18" /></>,
  grip: <><circle cx="9" cy="6.5" r="1.1" fill="currentColor" stroke="none" /><circle cx="15" cy="6.5" r="1.1" fill="currentColor" stroke="none" /><circle cx="9" cy="12" r="1.1" fill="currentColor" stroke="none" /><circle cx="15" cy="12" r="1.1" fill="currentColor" stroke="none" /><circle cx="9" cy="17.5" r="1.1" fill="currentColor" stroke="none" /><circle cx="15" cy="17.5" r="1.1" fill="currentColor" stroke="none" /></>,
  check: <><path d="m5 12.5 4.5 4.5L19 7.5" /></>,
  more: <><circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none" /></>,
  music: <><path d="M9 18V5.5l10-2V16" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="16.5" cy="16" r="2.5" /></>,
  sidebar: <><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M9 4v16" /></>,
  chevronRight: <><path d="m9 6 6 6-6 6" /></>,
  shield: <><path d="M12 3 5 6v5.5c0 4.5 3 8.2 7 9.5 4-1.3 7-5 7-9.5V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></>,
  tv: <><rect x="3" y="5" width="18" height="12.5" rx="2.5" /><path d="M10.5 9.2 14.8 11.3l-4.3 2.1V9.2ZM8.5 20h7" /></>,
};

export function WorkbenchIcon({ name, size = 20 }: { name: WorkbenchIconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}