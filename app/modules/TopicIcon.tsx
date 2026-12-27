import type { ReactNode } from "react";

type Topic = {
  matches: RegExp;
  category: string;
  color: string;
  icon: ReactNode;
};

const topics: Topic[] = [
  {
    matches: /grønland|arktis|nordatlant|rigsfællesskab/i,
    category: "Rigsfællesskabet",
    color: "#88d6ff",
    icon: (
      <>
        <path fill="currentColor" fillOpacity=".18" d="M1.5 19.5 10 4l5 9 2.5-4 5 10.5Z" />
        <path d="m6 11.5 2.5-1 2 2 2.5-2M15 13l-2.5 4" />
        <circle cx="18" cy="5" r="1.7" fill="#def5ff" stroke="none" />
      </>
    ),
  },
  {
    matches: /færø/i,
    category: "Rigsfællesskabet",
    color: "#bca6ff",
    icon: (
      <>
        <path d="M3 22V3" stroke="#e2deff" />
        <path fill="#fff" strokeWidth="1" d="M3.5 4.5c8-6 10 3.5 18-1v12c-8 4.5-10-5-18 1Z" />
        <path d="M4 10.2c7.5-5.3 10 3.6 17-.5M9 3v11" stroke="#34509a" strokeWidth="3.6" />
        <path d="M4 10.2c7.5-5.3 10 3.6 17-.5M9 3v11" stroke="#ff5466" strokeWidth="1.85" />
      </>
    ),
  },
  {
    matches: /danmark|dansk|dannebrog|fædreland/i,
    category: "Riget",
    color: "#ff8089",
    icon: (
      <>
        <path d="M3 22V3" stroke="#ffe0db" />
        <path
          fill="#f25768"
          strokeWidth="1.1"
          d="M3.5 4.5c8-6 10 3.5 18-1v12c-8 4.5-10-5-18 1Z"
        />
        <path d="M4 10.2c7.5-5.3 10 3.6 17-.5M9 3v11" stroke="white" strokeWidth="2" />
      </>
    ),
  },
  {
    matches: /dronning|konge|prins|mary|margrethe|frederik|christian|isabella|vincent|josephine|majestæt/i,
    category: "Kongehuset",
    color: "#f7d48a",
    icon: (
      <>
        <path fill="currentColor" fillOpacity=".22" d="M4.5 17 2 7l5.5 4L12 4l4.5 7L22 7l-2.5 10Z" />
        <path d="M5 20h14" />
        <path fill="#fff3cd" stroke="none" d="m12 10 1.5 2-1.5 2-1.5-2Z" />
      </>
    ),
  },
  {
    matches: /fællesskab|sammen|hinanden|frivillig|befolkning|medmenneske|\bunge|ældre|\bfolk\b/i,
    category: "Samfund",
    color: "#79dec3",
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" fill="currentColor" fillOpacity=".2" />
        <path fill="currentColor" fillOpacity=".16" d="M2 20a7 6 0 0 1 14 0Z" />
        <path d="M15.5 5a3.3 3.3 0 0 1 0 6.4M17.5 14.5Q22 15.5 22 20h-3" />
      </>
    ),
  },
  {
    matches: /fred|frihed|forsoning|håb/i,
    category: "Værdier",
    color: "#c5a6ff",
    icon: (
      <g fill="currentColor" fillOpacity=".17">
        <path d="M3 21 15 9M15 9q-.6-6 6-6 0 6.6-6 6ZM11 13Q5 10 9 4q4 4 2 9ZM11 13q3 6 9 2-4-4-9-2ZM6 18q-5-2-3-7 4 2 3 7ZM6 18q2 5 7 3-2-4-7-3Z" />
      </g>
    ),
  },
  {
    matches: /familie|børn|kærlighed|omsorg|hjerte|savn|\btak|glæde/i,
    category: "Relationer",
    color: "#ff92ba",
    icon: (
      <>
        <path fill="currentColor" fillOpacity=".2" d="M12 21C9 18 2 13.5 2 9a5.5 5.5 0 0 1 10-3.2A5.5 5.5 0 0 1 22 9c0 4.5-7 9-10 12Z" />
        <path d="M5.5 9A2 2 0 0 1 7 7" />
      </>
    ),
  },
  {
    matches: /klima|natur|miljø|grøn|bæredygtig|planet|skov/i,
    category: "Klima og natur",
    color: "#9bdc91",
    icon: (
      <>
        <path fill="currentColor" fillOpacity=".16" d="M5.5 17.5C.5 5 13 7 20 2.5c1 10-1 20-14.5 15Z" />
        <path d="M3 21q4-6 12-11m-5 4v-3" />
      </>
    ),
  },
  {
    matches: /krig|konflikt/i,
    category: "Konflikter",
    color: "#ff957e",
    icon: (
      <>
        <path fill="currentColor" fillOpacity=".15" d="m12 2 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5Z" />
        <path d="M12 7v5m0 3v.1" />
      </>
    ),
  },
  {
    matches: /verden|ukraine|rusland|europa|\busa\b|trump|mellemøsten|gaza|israel|international|udland/i,
    category: "Udland",
    color: "#85afff",
    icon: (
      <>
        <circle cx="12" cy="12" r="9.5" fill="currentColor" fillOpacity=".15" />
        <ellipse cx="12" cy="12" rx="4" ry="9.5" />
        <path d="M2.5 12h19" />
      </>
    ),
  },
  {
    matches: /forsvar|soldat|veteran|politi(?!k|s)|sikkerhed|nato|beredskab|udsendt/i,
    category: "Forsvar",
    color: "#8fc8ee",
    icon: (
      <>
        <path fill="currentColor" fillOpacity=".16" d="m12 2 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
  },
  {
    matches: /fremtid|udvikling|forandring/i,
    category: "Perspektiver",
    color: "#ffbf78",
    icon: (
      <>
        <path fill="currentColor" fillOpacity=".2" d="M6.5 16a5.5 5.5 0 0 1 11 0Z" />
        <path d="M2 16h20M6 20h12M12 3v3M5 6l2 2m12-2-2 2M2 11l1.5.5M22 11l-1.5.5" />
      </>
    ),
  },
  {
    matches: /kunstig intelligens|teknologi|digital|hacker|cyber|robot|\bai\b/i,
    category: "Teknologi",
    color: "#83d7eb",
    icon: (
      <>
        <rect x="5" y="5" width="14" height="14" rx="3" fill="currentColor" fillOpacity=".16" />
        <rect x="9" y="9" width="6" height="6" rx="1" />
        <path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3" />
      </>
    ),
  },
  {
    matches: /demokrati|folketing|regering|valg|politik|statsminister/i,
    category: "Samfund",
    color: "#acaaff",
    icon: (
      <>
        <path fill="currentColor" fillOpacity=".2" d="M2 8 12 2l10 6Z" />
        <path d="M5 11v6m4.5-6v6m5-6v6m4.5-6v6M2 21h20" />
      </>
    ),
  },
  {
    matches: /sundhed|hospital|syge|læge|trivsel/i,
    category: "Velfærd",
    color: "#79dec3",
    icon: (
      <path
        fill="currentColor"
        fillOpacity=".18"
        d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z"
      />
    ),
  },
  {
    matches: /jul|advent/i,
    category: "Højtider",
    color: "#93d998",
    icon: (
      <>
        <path fill="currentColor" fillOpacity=".18" d="m12 2 6 8h-3l5.5 8h-17L9 10H6Z" />
        <path d="M12 18v4" />
      </>
    ),
  },
  {
    matches: /nytår|godt år|fest|fyrværkeri|fejre/i,
    category: "Højtider",
    color: "#ffbc7b",
    icon: (
      <>
        <path fill="currentColor" fillOpacity=".23" d="M10 3q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8Z" />
        <path d="M19 2v5m-2.5-2.5h5M18 16v6m-3-3h6" />
      </>
    ),
  },
];

const speech = {
  category: "Talen",
  color: "#acbaf6",
  icon: (
    <>
      <rect x="8" y="2" width="8" height="13" rx="4" fill="currentColor" fillOpacity=".2" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v4m-3 0h6M8 7h2m4 0h2" />
    </>
  ),
};

function topicFor(title: string) {
  return topics.find(({ matches }) => matches.test(title)) ?? speech;
}

export function getCategory(title: string) {
  return topicFor(title).category;
}

export function topicColor(title: string) {
  return topicFor(title).color;
}

export default function TopicIcon({ title }: { title: string }) {
  const { color, icon } = topicFor(title);
  return (
    <svg
      aria-hidden="true"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      color={color}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icon}
    </svg>
  );
}
