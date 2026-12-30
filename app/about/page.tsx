import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About | Max Pelot",
  description:
    "Full-stack engineer, web developer, and web designer building maintainable sites and usable design.",
};

export default function AboutPage() {
  return (
    <main className="relative bg-black">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1024px] bg-gradient-to-b from-[#1b1e50] to-black" />
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col px-6 pb-24 pt-32 sm:px-[105px] sm:pt-44">
        <section className="flex flex-col items-center gap-10 md:flex-row md:m-auto md:items-start md:items-center md:gap-10">
          <Image
            src="/about-portrait.jpg"
            alt="Max Pelot"
            width={1569}
            height={1570}
            preload
            fetchPriority="high"
            sizes="296px"
            className="size-[220px] shrink-0 rounded-full object-cover sm:size-[296px]"
          />
          <div className="max-w-[603px]">
            <h1 className="font-display text-[clamp(2rem,4vw,2.5rem)] font-bold text-white">
              Hello! I’m Max
            </h1>
            <p className="mt-5 text-xl leading-[30px] text-white">
              I’m a Full-Stack engineer, web developer, and web designer. I enjoy
              building experiences by embracing every aspect of its creation —
              from a robust and maintainable codebase, to the usable and
              delightful design.
            </p>
            <a
              href="/Max_Pelot_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Resume (opens in a new tab)"
              className="mt-8 inline-flex h-12 items-center gap-3 rounded-[21px] bg-[#b8b8b833] px-6 text-xl font-semibold text-white transition-colors hover:bg-[#b8b8b866] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              View Resume
              <Image src="/external-link.svg" alt="" width={23} height={23} />
            </a>
          </div>
        </section>

        <section className="mt-28 flex flex-col gap-10 md:mt-40 md:flex-row md:items-center md:justify-between md:gap-16">
          <p className="max-w-[603px] text-xl leading-9 text-white">
            I’m a multidisciplinary developer with a background in Computer
            Science and Emerging Media, giving me a versatile foundation that
            spans software development, UX design, and graphic design. While my
            current focus is on software development, I am open to any
            opportunity that allows me to solve meaningful problems and create
            impactful experiences.
          </p>
          <Image
            src="/about-graduation.jpg"
            alt="Max Pelot in graduation regalia under the UGA arch"
            width={1537}
            height={2305}
            sizes="(max-width: 768px) 100vw, 379px"
            className="aspect-[379/569] w-full max-w-[379px] rounded-[32px] object-cover"
          />
        </section>

        <section className="mt-28 flex flex-col gap-10 md:mt-40 md:flex-row md:items-center md:justify-between md:gap-16">
          <Image
            src="/about-conference.jpg"
            alt="Max Pelot seated at a conference desk"
            width={2197}
            height={2925}
            sizes="(max-width: 768px) 100vw, 362px"
            className="aspect-[362/483] w-full max-w-[362px] rounded-[32px] object-cover"
          />
          <p className="max-w-[571px] text-xl leading-9 text-white">
            What drives me is the ability to work on projects with real,
            tangible outcomes — whether it’s developing a tool that enhances
            productivity, crafting an engaging user experience, or contributing
            to cutting-edge technology. I thrive in collaborative environments
            where problem-solving is a shared passion and teamwork extends
            beyond just work.
          </p>
        </section>

        <section className="mt-28 flex flex-col gap-10 md:mt-40 md:flex-row md:items-center md:justify-between md:gap-16">
          <p className="max-w-[515px] text-xl leading-9 text-white">
            When it comes to working with clients and collaborators, I value
            clear and open communication. Transparency — whether about ambitious
            goals or potential challenges — ensures that projects succeed and
            everyone involved is on the same page. As long as open honesty is
            valued, I’ll be there when the hours run long.
          </p>
          <Image
            src="/about-overlook.jpg"
            alt="Max Pelot at a rocky overlook above the water"
            width={2944}
            height={2208}
            sizes="(max-width: 768px) 100vw, 470px"
            className="aspect-[470/353] w-full max-w-[470px] rounded-[32px] object-cover"
          />
        </section>

        <p className="mt-28 text-center font-display text-[clamp(1.75rem,3vw,2.25rem)] font-medium text-white md:mt-40">
          Let’s build something great together!
        </p>
      </div>
    </main>
  );
}
