import type { Locale } from "@/lib/i18n";

// Small SVG flags for the language switch. SVG, not emoji: Windows shows
// emoji flags as two letters.
export default function Flag({ code }: { code: Locale }) {
  return (
    <svg className="flag" viewBox="0 0 60 40" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      {code === "it" ? (
        <>
          <rect width="20" height="40" fill="#009246" />
          <rect x="20" width="20" height="40" fill="#fff" />
          <rect x="40" width="20" height="40" fill="#CE2B37" />
        </>
      ) : (
        <g transform="translate(0 5)">
          <rect width="60" height="30" fill="#012169" />
          <path d="M0 0l60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
          <path d="M0 0l60 30M60 0L0 30" stroke="#C8102E" strokeWidth="2" />
          <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
          <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
        </g>
      )}
    </svg>
  );
}
