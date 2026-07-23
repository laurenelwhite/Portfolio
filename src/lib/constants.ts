export const SITE = {
  name: "Lauren White",
  title: "Lauren White — AI Product, Growth & Product Strategy",
  description:
    "AI product and growth leader who turns complex systems into products people understand, adopt, and return to. Founder of ArtPraxis.",
  url: "https://laurenelwhite.github.io", // update after Vercel custom domain
  location: "San Francisco Bay Area",
  email: "laurenelwhite@gmail.com",
  github: "https://github.com/laurenelwhite",
  linkedin: null as string | null, // replace with confirmed LinkedIn URL when available
  resume: "/resume.pdf", // place resume.pdf in /public when ready
} as const;

export const ARTPRAXIS = {
  name: "ArtPraxis",
  url: "https://artpraxis.art",
  status: "In development",
  tagline:
    "An AI art instructor that turns any reference image into a personalized, step-by-step painting lesson.",
  roles: "Founder / Product Strategy / UX / AI Systems / Engineering Direction",
} as const;

export const NAV_LINKS = [
  { href: "/work/artpraxis", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
