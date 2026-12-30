import Image from "next/image";
import { RotatingPhrase } from "./components/rotating-phrase";
import Link from "next/link"; 

export default function Home() {
  return (
    <main className="relative min-h-svh overflow-hidden bg-black">
      <Image
        src="/hero.jpg"
        alt="Max Pelot working at a laptop"
        width={1024}
        height={768}
        preload
        fetchPriority="high"
        sizes="134vh"
        className="absolute top-0 right-0 h-svh w-auto max-w-none max-[720px]:translate-x-[56vw]"
      />
      <div className="relative z-10 flex min-h-svh flex-col px-6 pt-[18vh] sm:px-32 sm:pt-[26vh]">
        <h1 className="font-display text-[clamp(1.7rem,5.5vw,3.5rem)] leading-[1.2] font-extrabold text-white">
          <span className="block">Professional websites,</span>
          <span className="block">hassle free.</span>
        </h1>
        <p className="mt-10 font-display text-[clamp(1.35rem,2.6vw,2rem)] leading-none font-medium text-[#e3e3e3] sm:mt-16">
          Built for <RotatingPhrase />
        </p>
        <div className="mt-16">
          <Link
            href="/services"
            className="glass-pill glass-pill-light inline-flex h-12 w-[248px] items-center justify-center rounded-full text-xl font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </main>
  );
}
