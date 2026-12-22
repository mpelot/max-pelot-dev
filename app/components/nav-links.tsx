"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
] as const;

function linkClass(active: boolean) {
  return active
    ? "font-bold text-white"
    : "font-normal text-white hover:text-white/80";
}

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="min-[720px]:absolute min-[720px]:left-1/2 min-[720px]:-translate-x-1/2"
    >
      <ul className="hidden items-center gap-8 text-xl min-[720px]:flex lg:gap-10">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${linkClass(active)}`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <details className="group relative min-[720px]:hidden">
        <summary className="cursor-pointer list-none text-sm font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white [&::-webkit-details-marker]:hidden">
          Menu
        </summary>
        <ul className="glass-menu fixed inset-x-3 top-[4.75rem] z-50 hidden flex-col gap-1 rounded-3xl px-3 py-2 group-open:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-2xl px-3 py-2 text-base ${linkClass(active)}`}
                  onClick={(event) => {
                    event.currentTarget.closest("details")?.removeAttribute("open");
                  }}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </details>
    </nav>
  );
}
