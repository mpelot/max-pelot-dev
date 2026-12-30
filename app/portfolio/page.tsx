import type { Metadata } from "next";
import { ProjectCard } from "../components/project-card";
import { projects } from "./projects";

export const metadata: Metadata = {
  title: "Portfolio | Max Pelot",
  description:
    "Past projects, including Best Credit Unions, a client portfolio site, SMQT Training, and Ritmo! for Apple Vision Pro.",
};

export default function PortfolioPage() {
  return (
    <main className="relative bg-black">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1024px] bg-gradient-to-b from-[#1b1e50] to-black" />
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col px-6 pb-24 pt-32 sm:px-[105px] sm:pt-44">
        <h1 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-9 text-white">
          Check out some of my past projects
        </h1>
        <div className="mt-12 flex flex-col gap-12">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              eagerImage={index === 0}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
