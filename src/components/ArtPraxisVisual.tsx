/**
 * CSS-based ArtPraxis product visual placeholder.
 * Replace frames with screenshots from /public/images/artpraxis/ when available:
 * - hero.png
 * - master-review.png
 * - stage-progression.png
 * - lesson-atelier.png
 */
export function ArtPraxisVisual({
  variant = "hero",
}: {
  variant?: "hero" | "flow" | "atelier";
}) {
  if (variant === "flow") {
    return (
      <div
        className="atelier-placeholder grid gap-3 border border-border p-4 sm:grid-cols-4 sm:p-5"
        aria-hidden
      >
        {["Reference", "Master", "Stages", "Lesson"].map((label, i) => (
          <div
            key={label}
            className="aspect-[4/5] border border-umber/25 bg-paper-elevated/70 p-3"
          >
            <div className="mb-2 h-1.5 w-10 bg-accent/30" />
            <div className="h-[70%] bg-gradient-to-b from-umber-soft to-paper-deep/80" />
            <p className="mt-2 text-[10px] uppercase tracking-wider text-muted">
              {String(i + 1).padStart(2, "0")} · {label}
            </p>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "atelier") {
    return (
      <div
        className="atelier-placeholder grid aspect-[16/9] grid-cols-[1fr_1.2fr] gap-3 border border-border p-4 sm:p-6"
        aria-hidden
      >
        <div className="border border-ink/10 bg-paper-elevated/60 p-3">
          <div className="mb-3 h-2 w-16 bg-border-strong" />
          <div className="aspect-square bg-gradient-to-br from-accent-wash via-umber-soft to-paper-deep" />
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex-1 border border-ink/10 bg-paper-elevated/70 p-3">
            <div className="mb-3 flex gap-2">
              <span className="h-2 w-12 bg-accent/40" />
              <span className="h-2 w-12 bg-border" />
            </div>
            <div className="h-[75%] bg-gradient-to-t from-umber/20 to-paper" />
          </div>
          <div className="h-10 border border-ink/10 bg-paper-elevated/80" />
        </div>
      </div>
    );
  }

  return (
    <div
      className="atelier-placeholder relative aspect-[16/10] overflow-hidden border border-border"
      aria-hidden
    >
      {/* Final screenshots: /public/images/artpraxis/hero.png */}
      <div className="absolute inset-0 opacity-60 texture-grid" />
      <div className="absolute left-[8%] top-[14%] h-[62%] w-[28%] border border-umber/35 bg-paper-elevated/55 shadow-[var(--shadow-soft)]" />
      <div className="absolute left-[38%] top-[20%] h-[56%] w-[24%] border border-accent/30 bg-accent-wash/60" />
      <div className="absolute right-[8%] top-[12%] h-[66%] w-[28%] border border-ink/15 bg-gradient-to-b from-umber-soft to-paper-deep" />
      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
        <span className="bg-paper-elevated/90 px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-umber">
          Atelier preview placeholder
        </span>
        <span className="bg-ink/80 px-3 py-1.5 text-xs text-paper-elevated">
          Add screenshots in /public/images/artpraxis
        </span>
      </div>
    </div>
  );
}
