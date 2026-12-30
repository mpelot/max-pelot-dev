import type { Metadata } from "next";
import { ContactForm } from "../components/contact-form";

export const metadata: Metadata = {
  title: "Contact | Max Pelot",
  description: "Send a message about a website project.",
};

export default function ContactPage() {
  return (
    <main className="relative bg-black">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1024px] bg-gradient-to-b from-[#1b1e50] to-black" />
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col px-6 pb-24 pt-32 sm:px-[105px] sm:pt-44">
        <h1 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-9 text-white">
          Contact
        </h1>
        <p className="mt-6 max-w-[640px] text-xl leading-[30px] text-white">
          Tell me about your project. I’ll respond as soon as I can.
        </p>
        <div className="glass-pill mt-12 max-w-[640px] rounded-[24px] px-6 py-8 md:px-10 md:py-10">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
