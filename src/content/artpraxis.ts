export const ARTPRAXIS_FLOW = [
  "Upload reference",
  "Choose medium and skill level",
  "Generate and review master target",
  "Generate progressive stages",
  "Study or paint",
  "Upload progress",
  "Complete and revisit the lesson",
] as const;

export const COMPOSITION_CONSTRAINTS = [
  "Crop",
  "Aspect ratio",
  "Subject count",
  "Subject placement",
  "Perspective",
  "Horizon context",
  "Composition",
  "Progressive visual continuity",
] as const;

export const PIPELINE_STEPS = [
  { id: "reference", label: "Original reference" },
  { id: "tutorial", label: "Tutorial generation" },
  { id: "master", label: "Composition-locked master painting" },
  { id: "vision", label: "Vision validation" },
  { id: "review", label: "User review" },
  { id: "accepted", label: "Accepted target" },
  { id: "stages", label: "Progressive stage generation" },
  { id: "quality", label: "Stage quality checks" },
  { id: "lesson", label: "Lesson experience" },
] as const;

export const PRODUCT_DECISIONS = [
  {
    title: "One accepted master becomes the source of truth",
    detail:
      "Users review and accept a master painting before stages are generated, so the lesson has a stable visual target.",
  },
  {
    title: "Stages derive from the master",
    detail:
      "Progressive stages are produced from the accepted master rather than independently regenerating the subject.",
  },
  {
    title: "The finished stage reuses the validated master",
    detail:
      "The final painting stage is the accepted master itself, preserving continuity and trust.",
  },
  {
    title: "Horizon checks are contextual",
    detail:
      "When no genuine horizon exists—such as close-ups—horizon validation becomes advisory rather than blocking.",
  },
  {
    title: "Lesson UI waits for assets",
    detail:
      "The atelier interface does not mount until required assets are ready, avoiding unfinished and confusing states.",
  },
  {
    title: "Explicit accept or regenerate",
    detail:
      "Users consciously accept or regenerate the master target before investing time in the lesson.",
  },
  {
    title: "Deterministic fallbacks preserve continuity",
    detail:
      "When generative refinement fails, fallback transforms keep the sequence teachable and compositionally consistent.",
  },
] as const;

export const ITERATIONS = [
  {
    problem: "Stages looked like unrelated illustrations.",
    response: "Move to a master-derived progression pipeline.",
  },
  {
    problem:
      "Value studies and early washes were too dark or looked like finished grayscale images.",
    response:
      "Add medium-specific stage intent and stricter visual progression requirements.",
  },
  {
    problem: "The lesson UI exposed unfinished states and confusing navigation.",
    response:
      "Introduce explicit generation states: creating, masterGenerating, masterReview, stageGenerating, ready, and error.",
  },
  {
    problem: "Validation rejected valid close-ups because of horizon checks.",
    response: "Make horizon validation context-aware and advisory.",
  },
  {
    problem: "Nested stage images failed Firebase Storage authorization.",
    response:
      "Add explicit owner-only rules for nested stage paths and harden authentication checks.",
  },
] as const;

export const FOUNDER_OWNERSHIP = [
  "Product vision and market framing",
  "Curriculum strategy",
  "UX direction",
  "Prompt and pipeline design",
  "Validation logic",
  "State architecture",
  "Quality evaluation",
  "Roadmap prioritization",
  "Implementation coordination using AI coding tools",
] as const;

export const DEMONSTRATES = [
  "AI product judgment",
  "Multimodal orchestration",
  "System design",
  "Failure-state design",
  "User trust",
  "Product quality",
  "Learning experience design",
  "Iterative execution",
  "Founder-level prioritization",
] as const;

export const NEXT_PHASE = [
  "Preloaded foundations lessons",
  "Landscape, still life, portrait, and figure curricula",
  "Downloadable lesson PDFs",
  "Progress analytics",
  "User testing",
  "Monetization after an initial testing period",
  "Support for watercolor, acrylic, oil, and gouache",
  "Mobile applications later",
  "Professional curriculum inspired by public teaching approaches from respected institutions and atelier programs—without reproducing copyrighted course materials",
] as const;

export const CASE_STUDY_SECTIONS = [
  { id: "opportunity", label: "Opportunity" },
  { id: "thesis", label: "Thesis" },
  { id: "flow", label: "Experience flow" },
  { id: "challenge", label: "Core challenge" },
  { id: "orchestration", label: "AI orchestration" },
  { id: "decisions", label: "Decisions" },
  { id: "iteration", label: "Iteration" },
  { id: "ux", label: "UX system" },
  { id: "founder", label: "Founder role" },
  { id: "demonstrates", label: "What this demonstrates" },
  { id: "next", label: "Next phase" },
] as const;
