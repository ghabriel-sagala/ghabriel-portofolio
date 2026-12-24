import type { SVGProps } from "react";

type ToolIconProps = SVGProps<SVGSVGElement>;

export function FigmaIcon({ className = "w-11 h-11", ...props }: ToolIconProps) {
  return (
    <svg {...props} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path fill="#F24E1E" d="M18 5h6v12h-6a6 6 0 0 1 0-12Z" />
      <path fill="#FF7262" d="M24 5h6a6 6 0 0 1 0 12h-6V5Z" />
      <path fill="#A259FF" d="M18 17h6v12h-6a6 6 0 0 1 0-12Z" />
      <circle cx="30" cy="23" r="6" fill="#1ABCFE" />
      <path fill="#0ACF83" d="M18 29h12v6a6 6 0 0 1-12 0v-6Z" />
    </svg>
  );
}

export function VsCodeIcon({ className = "w-11 h-11", ...props }: ToolIconProps) {
  return (
    <svg {...props} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path fill="#007ACC" d="m37 4 9 4v32l-9 4L17 29l-7 7-8-6 10-6-10-8 8-6 7 7L37 4Z" />
      <path fill="#1F9CF0" d="M37 4v40L17 29l13-5-13-5L37 4Z" />
      <path fill="#007ACC" d="m17 19 13 5-13 5-5-5 5-5Z" />
    </svg>
  );
}

export function CppIcon({ className = "w-11 h-11", ...props }: ToolIconProps) {
  return (
    <svg {...props} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path fill="#00599C" d="m24 3 19 10.5v21L24 45 5 34.5v-21L24 3Z" />
      <path fill="#3178C6" d="M24 3 43 13.5v21L24 45V3Z" />
      <path fill="#6CB6F4" d="m9 15 15-8v4L12 18v12l-3-1.7V15Z" opacity=".8" />
      <text x="24" y="28" fill="#FFF" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700" textAnchor="middle">
        C++
      </text>
    </svg>
  );
}

export function JavaScriptIcon({ className = "w-11 h-11", ...props }: ToolIconProps) {
  return (
    <svg {...props} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path fill="#F7DF1E" d="M5 5h38v38H5z" />
      <text x="37" y="37" fill="#161616" fontFamily="Arial, sans-serif" fontSize="17" fontWeight="700" textAnchor="end">
        JS
      </text>
    </svg>
  );
}

export function PythonIcon({ className = "w-11 h-11", ...props }: ToolIconProps) {
  return (
    <svg {...props} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path fill="#3776AB" d="M23 4c-9 0-13 3-13 9v9h17v4H8c-5 0-7 4-7 9 0 6 4 9 11 9h6v-8c0-5 4-8 9-8h8c4 0 7-3 7-8v-6c0-7-5-10-14-10Zm-4 5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
      <path fill="#FFD43B" d="M25 44c9 0 13-3 13-9v-9H21v-4h19c5 0 7-4 7-9 0-6-4-9-11-9h-6v8c0 5-4 8-9 8h-8c-4 0-7 3-7 8v6c0 7 5 10 14 10Zm4-5a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z" />
    </svg>
  );
}

export function JavaIcon({ className = "w-11 h-11", ...props }: ToolIconProps) {
  return (
    <svg {...props} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path d="M19 6c5 4-5 5 0 10M27 4c6 5-6 6 0 12M34 7c5 4-4 5 0 9" fill="none" stroke="#ED8B00" strokeLinecap="round" strokeWidth="2.5" />
      <path fill="#5382A1" d="M10 20h25v11c0 5-4 8-9 8h-7c-5 0-9-3-9-8V20Z" />
      <path fill="#ED8B00" d="M35 23h3a4 4 0 0 1 0 8h-4v-3h4a1 1 0 0 0 0-2h-3v-3ZM8 42h30v2H8z" />
      <path d="M14 34c4 3 13 3 18 0" fill="none" stroke="#E8F0F5" strokeLinecap="round" strokeWidth="1.5" />
    </svg>
  );
}

export function ExcelIcon({ className = "w-11 h-11", ...props }: ToolIconProps) {
  return (
    <svg {...props} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path fill="#217346" d="M10 5h25l8 8v30H10z" />
      <path fill="#185C37" d="M35 5v9h8z" />
      <path fill="#107C41" d="M5 13h25v25H5z" />
      <path d="m12 19 10 14m0-14L12 33" fill="none" stroke="#FFF" strokeLinecap="round" strokeWidth="3.5" />
    </svg>
  );
}

export function GitIcon({ className = "w-11 h-11", ...props }: ToolIconProps) {
  return (
    <svg {...props} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path fill="#F05032" d="M24 3 45 24 24 45 3 24 24 3Z" />
      <path d="M18 16v16m0-9h11a4 4 0 0 0 4-4v-1m-15 5h9a4 4 0 0 1 4 4v5" fill="none" stroke="#FFF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
      <circle cx="18" cy="15" r="3" fill="#FFF" />
      <circle cx="33" cy="17" r="3" fill="#FFF" />
      <circle cx="31" cy="35" r="3" fill="#FFF" />
      <circle cx="18" cy="33" r="3" fill="#FFF" />
    </svg>
  );
}

export function LaravelIcon({ className = "w-11 h-11", ...props }: ToolIconProps) {
  return (
    <svg {...props} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path d="m7 13 10-6 10 6v11l-10 6-10-6V13Zm10-6v11m10-5 8-5 8 5v10l-8 5-8-5m0-10 8 5 8-5m-8 5v10m-18-6 10 6 10-6" fill="none" stroke="#FF2D20" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
      <path d="m7 13 10 6 10-6" fill="none" stroke="#FF725E" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export function NextJsIcon({ className = "w-11 h-11", ...props }: ToolIconProps) {
  return (
    <svg {...props} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="21" fill="#111827" />
      <path fill="#FFF" d="M14 34V14h4l12 14V14h4v20h-4L18 20v14z" />
      <path d="m27 28 8 10" fill="none" stroke="#9CA3AF" strokeLinecap="round" strokeWidth="1.5" />
    </svg>
  );
}

export function ReactIcon({ className = "w-11 h-11", ...props }: ToolIconProps) {
  return (
    <svg {...props} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="#61DAFB" strokeWidth="2">
        <ellipse cx="24" cy="24" rx="21" ry="8" opacity=".4" strokeWidth="4" />
        <ellipse cx="24" cy="24" rx="21" ry="8" />
        <ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(60 24 24)" />
        <ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(120 24 24)" />
      </g>
      <circle cx="24" cy="24" r="3.5" fill="#61DAFB" />
    </svg>
  );
}

export function TypeScriptIcon({ className = "w-11 h-11", ...props }: ToolIconProps) {
  return (
    <svg {...props} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <rect x="4" y="4" width="40" height="40" rx="5" fill="#3178C6" />
      <text x="24" y="32" fill="#FFF" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="700" textAnchor="middle">
        TS
      </text>
    </svg>
  );
}

export function MySqlIcon({ className = "w-11 h-11", ...props }: ToolIconProps) {
  return (
    <svg {...props} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path d="M6 33c8-1 9-15 19-17 7-2 12 1 17 6-7-3-12-2-16 2-4 4-6 10-13 12-3 1-5 0-7-3Z" fill="#00758F" />
      <path d="M25 16c3-5 8-7 13-6-3 2-4 4-5 7m-2 16c4 2 8 2 12 0-3 4-9 5-14 3" fill="none" stroke="#F29111" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
      <circle cx="32" cy="17" r="1" fill="#FFF" />
    </svg>
  );
}

export function NodeJsIcon({ className = "w-11 h-11", ...props }: ToolIconProps) {
  return (
    <svg {...props} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path fill="#339933" d="m24 3 19 10.5v21L24 45 5 34.5v-21L24 3Z" />
      <path fill="#68A063" d="M24 3 43 13.5v21L24 45V3Z" />
      <text x="24" y="29" fill="#FFF" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="700" textAnchor="middle">
        JS
      </text>
    </svg>
  );
}

export function TailwindIcon({ className = "w-11 h-11", ...props }: ToolIconProps) {
  return (
    <svg {...props} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path d="M9 19c2.5-6 7-9 13-9 9 0 10 7 15 7 2 0 4-1 6-3-2.5 6-7 9-13 9-9 0-10-7-15-7-2 0-4 1-6 3Zm-4 16c2.5-6 7-9 13-9 9 0 10 7 15 7 2 0 4-1 6-3-2.5 6-7 9-13 9-9 0-10-7-15-7-2 0-4 1-6 3Z" fill="#06B6D4" />
      <path d="M28 10c4 1 6 4 9 6 2 0 4-1 6-3-1 3-3 5-5 6" fill="none" stroke="#67E8F9" strokeLinecap="round" strokeWidth="1.5" />
    </svg>
  );
}

export function GitHubIcon({ className = "w-11 h-11", ...props }: ToolIconProps) {
  return (
    <svg {...props} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path fill="#E5E7EB" d="M15 7 9 5l1 10a14 14 0 0 0-4 10c0 7 4 12 11 14v-5c-2 1-4 0-5-2l-2-3c-1-2-2-2-3-2 2 0 3 1 4 3 1 2 3 3 6 2 1-2 2-3 4-3-6-1-10-4-10-9 0-2 1-4 2-5-1-2-1-4 0-6 3 0 5 2 6 3 2-1 4-1 6-1s4 0 6 1c1-1 3-3 6-3 1 2 1 4 0 6 1 1 2 3 2 5 0 5-4 8-10 9 3 1 5 4 5 8v2c6-3 10-8 10-15 0-5-2-9-6-12l1-10-6 2c-2-1-5-2-8-2s-6 1-8 2Z" />
    </svg>
  );
}
