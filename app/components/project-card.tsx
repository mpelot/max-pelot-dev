import Image from "next/image";
import type { Project, ProjectImage, ProjectLink } from "../portfolio/projects";

function ProjectThumbnail({
  image,
  eager,
}: {
  image: ProjectImage;
  eager: boolean;
}) {
  return (
    <div
      className="relative mt-6 w-full max-w-[334px] overflow-hidden rounded-[32px]"
      style={{ aspectRatio: image.aspectRatio ?? "334 / 191" }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="334px"
        loading={eager ? "eager" : "lazy"}
        className="object-cover"
        style={{ objectPosition: image.position ?? "center" }}
      />
    </div>
  );
}

function ProjectTags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-5 flex max-w-[334px] flex-wrap gap-x-2 gap-y-3">
      {tags.map((tag) => (
        <li
          key={tag}
          className="inline-flex h-5 items-center rounded-[21px] bg-[#b8b8b833] px-3 font-display text-xs font-semibold text-white"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({
  links,
  projectTitle,
}: {
  links: ProjectLink[];
  projectTitle: string;
}) {
  return (
    <ul className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} - ${projectTitle} (opens in a new tab)`}
            className="inline-flex h-10 items-center gap-3 rounded-[21px] bg-[#b8b8b833] px-8 font-semibold transition-colors hover:bg-[#b8b8b866] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {link.label}
            <Image
              src="/external-link.svg"
              alt=""
              width={23}
              height={23}
              className="shrink-0"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ProjectCard({
  project,
  eagerImage = false,
}: {
  project: Project;
  eagerImage?: boolean;
}) {
  const { title, date, image, tags, summary, bullets, links = [] } = project;

  return (
    <article className="glass-pill grid gap-8 rounded-[24px] px-6 py-8 md:p-10 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,334px)_minmax(0,1fr)] xl:gap-14 xl:p-12">
      <div>
        <h2 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-9 text-white">
          {title}
        </h2>
        <p className="mt-2 text-base leading-9 text-[#929292]">{date}</p>
        <ProjectThumbnail image={image} eager={eagerImage} />
        <ProjectTags tags={tags} />
      </div>
      <div className="text-base leading-6 text-white">
        <p>{summary}</p>
        <ul className="mt-6 list-disc pl-6">
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        {links.length > 0 && (
          <ProjectLinks links={links} projectTitle={title} />
        )}
      </div>
    </article>
  );
}
