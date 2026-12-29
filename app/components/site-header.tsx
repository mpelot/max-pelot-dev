import Link from "next/link";
import { NavLinks } from "./nav-links";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-9">
      <div className="glass-pill relative flex h-12 items-center gap-3 rounded-full px-4 sm:h-16 sm:pl-12 sm:pr-2">
        <Link
          href="/"
          className="font-mono text-[clamp(1rem,2.2vw,2rem)] font-medium leading-none tracking-tight text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          MaxPelot_Dev_
        </Link>
        <NavLinks />
        <Link
          href="/contact"
          className="glass-pill glass-pill-light ml-auto inline-flex h-10 shrink-0 items-center justify-center rounded-full px-4 text-sm font-medium whitespace-nowrap text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-12 sm:px-10 sm:text-xl"
        >
          Contact Me
        </Link>
      </div>
    </header>
  );
}
