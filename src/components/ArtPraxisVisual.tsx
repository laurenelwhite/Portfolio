/** Editorial process illustration, not a screenshot or AI-generated art reference. */
const stages = [
  { number: "01", title: "Photograph", detail: "Authentic reference imagery" },
  { number: "02", title: "Plan", detail: "Instructor-directed objectives" },
  { number: "03", title: "Practice", detail: "Medium-aware stages and materials" },
  { number: "04", title: "Reflect", detail: "Student work and feedback" },
];
export function ArtPraxisVisual({ variant = "hero" }: { variant?: "hero" | "flow" | "atelier" }) {
  if (variant === "atelier") {
    return <div className="border border-border bg-paper-elevated p-6 sm:p-9">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">ArtPraxis · Instructor workspace</p>
      <h3 className="mt-4 font-serif text-2xl text-ink">A lesson shaped by the teacher.</h3>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {["Choose a real photograph","Set medium and skill level","Review and edit each stage","Guide physical practice"].map((label,i)=><div key={label} className="border-l-2 border-marigold bg-paper px-4 py-3"><span className="text-xs text-muted">0{i+1}</span><p className="mt-1 text-sm font-medium text-ink">{label}</p></div>)}
      </div>
      <p className="mt-6 text-xs text-muted">Conceptual workflow · Product in active development</p>
    </div>;
  }
  return <div className="relative overflow-hidden border border-border bg-paper-elevated px-5 py-10 sm:px-10 sm:py-14">
    <div className="absolute right-0 top-0 h-2 w-1/3 bg-marigold" aria-hidden />
    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">ArtPraxis · Practice. Progress. Master.</p>
    <h3 className="mt-5 max-w-2xl font-serif text-3xl leading-tight text-midnight sm:text-4xl">From a real photograph to a teachable art lesson.</h3>
    <p className="mt-4 max-w-xl text-sm text-ink-soft sm:text-base">An instructor-led workflow connecting observation, technique, and the experience of making something by hand.</p>
    <div className="mt-9 grid gap-3 sm:grid-cols-4">
      {stages.map(stage=><div key={stage.number} className="min-h-36 border-t-2 border-plum bg-paper p-4"><span className="font-serif text-2xl text-accent">{stage.number}</span><h4 className="mt-4 text-base font-semibold text-midnight">{stage.title}</h4><p className="mt-1 text-xs leading-relaxed text-ink-soft">{stage.detail}</p></div>)}
    </div>
    <p className="mt-6 text-xs text-muted">Conceptual product illustration · Not a live product screenshot</p>
  </div>;
}
