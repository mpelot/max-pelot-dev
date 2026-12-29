import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Portfolio | Max Pelot",
  description: "Past website projects, including Best Credit Unions.",
};

const tags = ["WordPress", "CSS", "MySQL", "Claude API", "PHP"] as const;

const bullets = [
  "Architected and developed the full application end-to-end, including frontend UI, backend logic, and database integrations",
  "Built a location-aware search system allowing users to filter credit unions by keyword and city/state",
  "Implemented a paid membership/listing registration system for credit unions to manage their own profiles and boost discoverability",
  "Utilized AI tools such as Claude API to bulk enrich Credit Union data while minimizing expenses",
  "Deployed and maintained the WordPress-based platform with custom development, SEO optimization, and ongoing content management",
] as const;

function ProjectCard() {
  return (
    <article className="glass-pill grid gap-8 rounded-[48px] px-6 py-8 md:grid-cols-[minmax(0,334px)_minmax(0,1fr)] md:gap-12 md:px-12 md:py-12">
      <div>
        <h2 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-9 text-white">
          Best Credit Unions
        </h2>
        <p className="mt-2 text-base leading-9 text-[#929292]">
          March 2026 - Present
        </p>
        <Image
          src="/best-credit-unions.png"
          alt="Best Credit Unions logo"
          width={1656}
          height={950}
          sizes="(max-width: 768px) 100vw, 334px"
          className="mt-4 h-auto w-full max-w-[334px] rounded-[32px] bg-white object-cover"
        />
        <ul className="mt-4 flex max-w-[334px] flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="inline-flex h-5 items-center rounded-[21px] bg-[#b8b8b833] px-3 font-display text-xs font-semibold text-white"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
      <div className="text-base leading-6 text-white">
        <p>
          Designed, built, and launched BestCreditUnions.com — a searchable
          directory of federally chartered credit unions across the U.S., helping
          consumers find and compare membership options by location and
          eligibility.
        </p>
        <ul className="mt-6 list-disc space-y-0 pl-6">
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function PortfolioPage() {
  return (
    <main className="relative bg-black">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1024px] bg-gradient-to-b from-[#1b1e50] to-black" />
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col px-6 pb-24 pt-32 sm:px-[105px] sm:pt-44">
        <h1 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-9 text-white">
          Check out some of my past projects
        </h1>
        <div className="mt-12 flex flex-col gap-12">
          <ProjectCard />
          <ProjectCard />
          <ProjectCard />
        </div>
      </div>
    </main>
  );
}
