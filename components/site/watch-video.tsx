import type { Locale } from "@/lib/i18n";

// Solid triangle only — the disc behind it plays the part of the outline. It is
// nudged right because a triangle's visual centre sits left of its bounding
// box, and would otherwise look pressed against the near edge.
function PlayTriangle() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="h-7 w-7 shrink-0 translate-x-[2px]"
    >
      <path
        d="M5.6 3.7 12.3 8l-6.7 4.3Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const watchLabel: Record<Locale, string> = {
  ru: "Смотреть видео",
  en: "Watch the video",
  hy: "Դիտել տեսանյութը",
};

// Fills the description slot of a card whose post is only a player: that post
// has nothing to summarise, and an empty slot left the card looking unfinished.
export function WatchVideoLine({ locale }: { locale: Locale }) {
  return (
    <span className="inline-flex flex-col items-center gap-2.5 text-sm font-medium text-[var(--color-gold)]">
      {/* White on the tinted panel behind it — the disc has to lift off that
          background rather than blend into it. */}
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-surface)] ring-1 ring-inset ring-[var(--color-gold-soft)]/30 transition duration-300 group-hover:scale-105 group-hover:ring-[var(--color-gold-soft)]/60">
        <PlayTriangle />
      </span>
      {watchLabel[locale]}
    </span>
  );
}
