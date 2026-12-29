import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services | Max Pelot",
  description:
    "Website development and professional design, with help for domain, hosting, and maintenance.",
};

const developmentPoints = [
  {
    lead: "Tailored",
    text: "My service is tailored to your exact niche. Whether you are looking for a website for you small business or personal blog, I’m ready to bring your vision to reality.",
  },
  {
    lead: "Flexible",
    text: "I am capable working with a variety of tools and platforms, and am always willing to learn more.",
  },
  {
    lead: "AI Proficient",
    text: "During my development process, I use AI tools as an accelerant, not a crutch. In my work, I utilize Claude Console and Cursor to expedite my workflow.",
  },
] as const;

const designPoints = [
  {
    lead: "Bespoke",
    text: "Every design will be built to your vision, not my template. I use AI to assist with the process, but never to cut corners. As an example, this website was designed manually in Figma.",
  },
  {
    lead: "Usable",
    text: "I adhere to the Laws of UX to ensure that each user experience is quick, frictionless, and intuitive.",
  },
  {
    lead: "Communicative",
    text: "I’ll keep you in the loop throughout the design process with frequent updates and check-ins.",
  },
] as const;

function ServiceCard({
  title,
  points,
}: {
  title: string;
  points: readonly { lead: string; text: string }[];
}) {
  return (
    <article className="glass-pill rounded-[48px] px-6 py-8 md:px-8 md:py-10">
      <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-9 text-white">
        {title}
      </h2>
      <ul className="mt-8 list-disc space-y-6 pl-6 text-base leading-6 text-white">
        {points.map((point) => (
          <li key={point.lead}>
            <span className="font-display font-bold">{point.lead}</span>
            {` - ${point.text}`}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function ServicesPage() {
  return (
    <main className="relative bg-black">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1024px] bg-gradient-to-b from-[#1b1e50] to-black" />
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col px-6 pb-24 pt-32 sm:px-[105px] sm:pt-44">
        <h1 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-9 text-white">
          What I Offer
        </h1>
        <p className="mt-6 text-xl leading-[30px] text-white">
          A one-stop-shop for all of your website creation needs, frictionless
          and affordable.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <ServiceCard title="Website Development" points={developmentPoints} />
          <ServiceCard title="Professional Design" points={designPoints} />
        </div>
        <section className="mt-20 flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
          <Image
            src="/help-circle.svg"
            alt=""
            width={90}
            height={90}
            className="shrink-0"
          />
          <div>
            <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-[30px] text-white">
              No technical experience? No problem.
            </h2>
            <p className="mt-4 max-w-[1019px] text-base leading-6 text-white">
              I can walk you through the process of domain registration, hosting,
              and ongoing maintenance. I guarantee that by the time I hand the
              project back to you or your team, you will have the resources to
              understand, maintain and update your new website.
            </p>
          </div>
        </section>
        <div className="mt-16 flex justify-center">
          <Link
            href="/contact"
            className="glass-pill glass-pill-light inline-flex h-12 w-[232px] items-center justify-center rounded-full text-xl font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </main>
  );
}
