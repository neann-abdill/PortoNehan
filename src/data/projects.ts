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
    id: "anshorussunnah",
    title: "Anshorussunnah",
    category: "Education Platform / Web Application",
    description:
      "An integrated learning platform for Pesantren Anshorussunnah Al-Islamy Mantingan. Students and staff can follow memorization progress, academic grades, assignments, exams, and SPP payments in one modern portal.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/images/anshorussunnah-cover.webp",
    alt: "Anshorussunnah learning platform landing page with the headline Membina Generasi Qurani.",
    layout: "landscape",
    focal: "center",
  },
  {
    id: "uangku",
    title: "UangKu",
    category: "Personal Finance / Mobile Application",
    description:
      "A personal financial management application focused on recording expenses, organizing spending with category envelopes, keeping notes, and bringing clarity to everyday finances.",
    technologies: ["TypeScript", "React", "Mobile UI"],
    image: "/images/uangku-cover.webp",
    alt: "UangKu landing page with the headline Setiap rupiah tahu pulang ke mana.",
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
];
