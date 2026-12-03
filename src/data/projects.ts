export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  alt: string;
  href?: string;
  layout: "portrait" | "landscape" | "square" | "wide";
  focal?: string;
};

export const projects: Project[] = [
  {
    id: "uangku",
    title: "Uangku",
    category: "Personal Finance / Mobile Application",
    description:
      "A personal financial management application focused on recording expenses, organizing spending with category envelopes, keeping notes, and bringing clarity to everyday finances.",
    technologies: ["TypeScript", "React", "Mobile UI"],
    image: "/images/uangku-cover.jpg",
    alt: "Placeholder cover image for Uangku, a personal finance application project.",
    layout: "landscape",
    focal: "center",
  },
  {
    id: "halowarga",
    title: "HaloWarga",
    category: "Digital Product / Development",
    description:
      "A digital product project exploring community-oriented product development. Details and contributions are presented as a placeholder and can be updated with confirmed features.",
    technologies: ["Web", "UI", "Development"],
    image: "/images/halowarga-cover.jpg",
    alt: "Placeholder cover image for HaloWarga, a digital product project.",
    layout: "portrait",
    focal: "center",
  },
  {
    id: "personal-portfolio",
    title: "Personal Portfolio",
    category: "Web Development / Creative Development",
    description:
      "This portfolio website — an editorial digital identity designed and built to express curiosity, craft, and a thoughtful approach to frontend experiences.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
    image: "/images/portfolio-cover.jpg",
    alt: "Placeholder cover image for the NEHAN personal portfolio project.",
    layout: "wide",
    focal: "center",
  },
  {
    id: "additional-project",
    title: "Additional Project",
    category: "Placeholder / Editable Entry",
    description:
      "An editable placeholder for a future project. Replace this entry in the centralized project data with real details, imagery, and links when available.",
    technologies: ["Editable"],
    image: "/images/project-04.jpg",
    alt: "Placeholder cover image for an additional project entry.",
    layout: "square",
    focal: "center",
  },
];
