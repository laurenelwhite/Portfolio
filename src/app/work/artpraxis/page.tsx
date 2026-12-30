import Link from "next/link";
import { ArtPraxisVisual } from "@/components/ArtPraxisVisual";
import { createMetadata } from "@/lib/metadata";
export const metadata = createMetadata({title:"ArtPraxis — Product Case Study",description:"ArtPraxis: an evolving instructor-led fine-art lesson planning platform, currently in development.",path:"/work/artpraxis"});
const principles=[
 {title:"Real references, not synthetic subjects",detail:"The current direction uses authentic photographs as the starting point for lessons and promotional examples. The aim is to teach observation, not to replace it."},
 {title:"The instructor remains the author",detail:"Teachers choose the medium, level, objectives, and source photographs; they review and revise lesson stages before sharing them."},
 {title:"Physical making is the outcome",detail:"Lessons should make brushwork, color mixing, materials, and practice understandable. Students make and document their own artwork."},
 {title:"Useful in a real classroom",detail:"Design priorities include editable lesson plans, accessible layouts, age-appropriate guidance, and alignment with visual arts standards. These remain areas of active development and validation."}
];
const phases=[
 {step:"01",title:"Identify the learning problem",detail:"Most image-led tutorials show what to copy without making the underlying decisions visible."},
 {step:"02",title:"Prototype a structured lesson",detail:"Explore how a photograph can become an ordered sequence of observation, technique, materials, and practice."},
 {step:"03",title:"Test the workflow",detail:"Evaluate legibility, stage quality, instructor controls, and reliability. Current beta feedback has revealed gaps that are being addressed."},
 {step:"04",title:"Refine for educators",detail:"Shift toward instructor customization, genuine reference photography, and an accountable physical-art outcome."}
];
export default function ArtPraxisCaseStudyPage(){return <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
<header className="border-b border-border pb-12 pt-12 sm:pb-16 sm:pt-20">
<p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Independent product · Case study</p>
<h1 className="mt-5 font-serif text-5xl tracking-tight text-ink sm:text-7xl">ArtPraxis</h1>
<p className="mt-6 max-w-3xl text-xl leading-relaxed text-ink-soft sm:text-2xl">Making the process of learning art more visible, adaptable, and grounded in real practice.</p>
<div className="mt-6 flex flex-wrap gap-3 text-sm text-muted"><span>Founder · Product strategy · UX direction · AI-assisted prototyping</span><span aria-hidden>·</span><span>In active development</span></div>
<div className="mt-10"><ArtPraxisVisual /></div>
</header>
<section className="grid gap-8 border-b border-border py-16 md:grid-cols-[1fr_2fr]">
<h2 className="font-serif text-3xl text-ink">The opportunity</h2>
<div className="space-y-5 text-lg leading-relaxed text-ink-soft"><p>Learning to paint involves a series of decisions: what to observe, what to simplify, which tools to use, and when to move to the next stage. Those decisions can be difficult to infer from a finished image.</p><p>ArtPraxis explores how instructors can build clearer, more customizable visual lessons from real photographs while keeping teaching judgment and hands-on practice at the center.</p></div>
</section>
<section className="py-16"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Product principles</p><h2 className="mt-3 font-serif text-3xl text-ink sm:text-4xl">Designed for the way art is actually taught.</h2><div className="mt-10 grid gap-x-10 gap-y-9 md:grid-cols-2">{principles.map(x=><article key={x.title} className="border-t border-border pt-5"><h3 className="font-serif text-2xl text-midnight">{x.title}</h3><p className="mt-3 leading-relaxed text-ink-soft">{x.detail}</p></article>)}</div></section>
<section className="border-y border-border bg-paper-elevated px-5 py-12 sm:px-10"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Experience direction</p><div className="mt-8"><ArtPraxisVisual variant="atelier" /></div></section>
<section className="py-16"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Process and iteration</p><h2 className="mt-3 font-serif text-3xl text-ink sm:text-4xl">A product shaped by testing and revision.</h2><div className="mt-10 grid gap-7 md:grid-cols-2">{phases.map(p=><article key={p.step} className="border-l-2 border-marigold pl-5"><span className="font-serif text-2xl text-accent">{p.step}</span><h3 className="mt-2 text-lg font-semibold text-midnight">{p.title}</h3><p className="mt-2 text-ink-soft">{p.detail}</p></article>)}</div></section>
<section className="border-t border-border py-14"><h2 className="font-serif text-3xl text-ink">What this work demonstrates</h2><p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">ArtPraxis brings together product framing, learning experience design, technical systems thinking, and iterative evaluation. My role spans the product vision, research, UX direction, workflow design, testing, and AI-assisted implementation coordination. The beta is still evolving; I do not present planned capabilities as finished or validated outcomes.</p><div className="mt-8 flex flex-wrap gap-3"><Link href="/contact" className="bg-accent px-5 py-3 text-sm font-medium text-paper-elevated hover:bg-accent-hover">Discuss this project</Link><a href="https://artpraxis.art" className="border border-border-strong px-5 py-3 text-sm font-medium text-accent hover:border-accent">ArtPraxis domain</a></div></section>
</div>}
