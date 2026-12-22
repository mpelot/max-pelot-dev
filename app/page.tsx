import Image from "next/image";
import { RotatingPhrase } from "./components/rotating-phrase";

export default function Home() {
  return (
    <main className="relative min-h-svh overflow-hidden bg-black">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#1b1e50] to-black"
      />
      <Image
        src="/hero.png"
        alt="Max Pelot working at a laptop"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-[70%_center]"
      />
      <div className="relative z-10 flex min-h-svh flex-col px-6 pt-[18vh] sm:px-[59px] sm:pt-[26vh]">
        <h1 className="font-display text-[clamp(1.7rem,5.5vw,4rem)] leading-[1.05] font-extrabold text-white">
          <span className="block">Professional websites,</span>
          <span className="block">hassle free.</span>
        </h1>
        <p className="mt-10 font-display text-[clamp(1.35rem,2.6vw,2rem)] leading-none font-medium text-[#e3e3e3] sm:mt-16">
          Built for <RotatingPhrase />
        </p>
      </div>
    </main>
  );
}
