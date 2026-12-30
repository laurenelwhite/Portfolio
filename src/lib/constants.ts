export const SITE = {
  name: "Lauren White",
  title: "Lauren White — AI Product, Growth & Product Strategy",
  description:
    "AI product and growth leader who turns complex systems into products people understand, adopt, and return to. Founder of ArtPraxis.",
  url: "https://laurenelwhite.com"
  location: "San Francisco Bay Area",
  email: "laurenelwhite@gmail.com",
  github: "https://github.com/laurenelwhite",
  linkedin: "https://www.linkedin.com/in/laurenelizwhite"
  resume: "https://docs.google.com/document/d/1vM03ZYf0kHT04jpASXWWn0n-TbJh9cMQDT2tMAkMl7M/edit",
} as const;

export const ARTPRAXIS = {
  name: "ArtPraxis",
  url: "https://artpraxis.art",
  status: "In development",
  tagline:
    "An evolving lesson-design platform for art educators, grounded in real photographs, physical practice, and thoughtful instruction.",
  roles: "Founder / Product Strategy / UX / AI Systems / Engineering Direction",
} as const;

export const NAV_LINKS = [
  { href: "/work/artpraxis", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
