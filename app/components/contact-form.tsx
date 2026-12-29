"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus("Please fill in your name, email, and message.");
      return;
    }

    setStatus(
      "Your message was recorded on this page. Mail delivery is not connected yet.",
    );
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      <label className="flex flex-col gap-2 text-base text-white">
        Name
        <input
          name="name"
          type="text"
          required
          autoComplete="name"
          className="h-12 rounded-2xl border border-white/20 bg-black/40 px-4 text-white outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        />
      </label>
      <label className="flex flex-col gap-2 text-base text-white">
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className="h-12 rounded-2xl border border-white/20 bg-black/40 px-4 text-white outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        />
      </label>
      <label className="flex flex-col gap-2 text-base text-white">
        Message
        <textarea
          name="message"
          required
          rows={6}
          className="resize-y rounded-2xl border border-white/20 bg-black/40 px-4 py-3 text-white outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        />
      </label>
      <button
        type="submit"
        className="glass-pill glass-pill-light mt-2 inline-flex h-12 items-center justify-center rounded-full px-10 text-xl font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        Send message
      </button>
      <p className="min-h-6 text-base leading-6 text-white" aria-live="polite">
        {status}
      </p>
    </form>
  );
}
