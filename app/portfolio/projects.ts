export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  /** CSS aspect-ratio of the image frame. Defaults to "334 / 191". */
  aspectRatio?: string;
  /** CSS object-position, used to adjust the crop. Defaults to center. */
  position?: string;
};

export type Project = {
  id: string;
  title: string;
  date: string;
  image: ProjectImage;
  tags: string[];
  summary: string;
  bullets: string[];
  links?: ProjectLink[];
};

/** Projects appear on the portfolio page in this order. */
export const projects: Project[] = [
  {
    id: "best-credit-unions",
    title: "Best Credit Unions",
    date: "March 2026 - Present",
    image: {
      src: "/best-credit-unions.png",
      alt: "Best Credit Unions logo",
    },
    tags: ["WordPress", "CSS", "MySQL", "Claude API", "PHP"],
    summary:
      "Designed, built, and launched BestCreditUnions.com — a searchable directory of federally chartered credit unions across the U.S., helping consumers find and compare membership options by location and eligibility.",
    bullets: [
      "Architected and developed the full application end-to-end, including frontend UI, backend logic, and database integrations.",
      "Built a location-aware search system allowing users to filter credit unions by keyword and city.",
      "Implemented a paid membership/listing registration system for credit unions to manage their own profiles and boost discoverability.",
      "Utilized AI tools such as Claude API to bulk enrich branch data while minimizing expenses.",
      "Deployed and maintained the WordPress-based platform with custom development, SEO optimization, and ongoing content management.",
    ],
    links: [{ label: "Visit Site", href: "https://bestcreditunions.com" }],
  },
  {
    id: "client-portfolio",
    title: "Client Portfolio",
    date: "August 2026",
    image: {
      src: "/client-portfolio.png",
      alt: "Sample portfolio site header with the placeholder name John Doe",
      aspectRatio: "334 / 99",
    },
    tags: ["WordPress", "CSS", "Figma"],
    summary:
      "Designed and developed a portfolio website for an anonymous client in WordPress. Includes an about section, service details, portfolio, and contact form.",
    bullets: [
      "Communicated frequently, keeping the client in the loop during the iteration process.",
      "Seamlessly integrated the client’s imagery into the palette and design.",
      "Educated the client on the WordPress block editor to ease the difficulty of future updates and ensure a smooth hand-off.",
    ],
  },
  {
    id: "smqt-training",
    title: "SMQT Training",
    date: "August 2024 - June 2025",
    image: {
      src: "/smqt-training.jpg",
      alt: "Blue-tinted photo of four smiling older adults inside the outline of Georgia",
      position: "center 52.7%",
    },
    tags: [
      "Storyline 360",
      "Client Communication",
      "Project Management",
      "Healthcare",
    ],
    summary:
      "Developed an engaging training course that helps prepare Georgia healthcare surveyors for the Surveyor Minimum Qualifications Test, or “SMQT”.",
    bullets: [
      "Collaborated with the Georgia Department of Public Health to develop comprehensive training for healthcare surveyors.",
      "Managed technical execution of Articulate Storyline 360, ensuring a balance between design, quality assurance, and stakeholder communication.",
      "Maintained test coverage and facilitated seamless platform integration to enhance operational efficiency.",
    ],
    links: [{ label: "Learn more", href: "https://nmi.cool/blog/smqt" }],
  },
  {
    id: "ritmo",
    title: "Ritmo!",
    date: "Spring 2024",
    image: {
      src: "/ritmo.jpg",
      alt: "Ritmo! logo in lime green on a wavy blue background",
      position: "center 44.7%",
    },
    tags: ["VisionOS", "SwiftUI", "RealityKit", "Git"],
    summary:
      "Developed and assisted designing Ritmo! — an AR Rhythm game for the Apple Vision Pro. Inspired by Beat Saber, players are tasked with matching their hand to the appropriate hand gesture to the tune of their favorite songs.",
    bullets: [
      "Learned how to work with VisionOS and RealityKit in preparation for this project",
      "Utilized Apple Vision Pro hand tracking and the Apple Music API",
      "Drove the game from early inception to release on the App Store using early developer documentation",
      "Programmed a bespoke system for custom gesture recognition using finger joint position data",
    ],
    links: [
      { label: "Watch the Trailer!", href: "https://youtu.be/arXTPerdGec" },
      { label: "Learn more", href: "https://nmi.cool/blog/ritmo/" },
    ],
  },
];
