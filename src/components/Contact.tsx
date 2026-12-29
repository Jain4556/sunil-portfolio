"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

export default function Contact({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const reset = useRef<number | undefined>(undefined);
  const email = useRef<HTMLSpanElement>(null);
  useEffect(() => () => window.clearTimeout(reset.current), []);

  async function copyEmail() {
    window.clearTimeout(reset.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      if (email.current) window.getSelection()?.selectAllChildren(email.current);
      setStatus("manual");
    }
    reset.current = window.setTimeout(() => setStatus("idle"), 3500);
  }

  return (
    <section className={`contact ${standalone ? "" : "border-t border-[var(--line)]"}`}>
      <Heading className="page-title">
        Let’s work together<span className="accent">.</span>
      </Heading>
      <p className="body-copy mx-auto mt-4 max-w-lg">
        I’m open to software development roles, internships and collaborations.
      </p>
      <div className="actions mt-6 justify-center">
        <a className="btn primary" href={`mailto:${profile.email}`}>
          <Mail /> Get in touch
        </a>
        <button type="button" className="btn" onClick={copyEmail} aria-live="polite">
          {status === "copied" ? (
            <>
              <Check /> Copied!
            </>
          ) : (
            <>
              <Copy /> Copy email
            </>
          )}
        </button>
      </div>
      <p className="meta mt-5 select-text">
        <span ref={email}>{profile.email}</span>
        <span role="status" className="block">
          {status === "manual" && "Email selected. Use your device’s Copy command."}
        </span>
      </p>
    </section>
  );
}
