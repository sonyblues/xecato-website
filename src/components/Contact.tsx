"use client";

import { useState, type FormEvent } from "react";
import Reveal from "./Reveal";
import { Section } from "./Section";
import { site } from "@/content/site";

const field =
  "w-full border-b border-hairline bg-transparent py-3 text-fg placeholder:text-fg-faint outline-none transition-colors duration-500 focus:border-accent";

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string };

export default function Contact() {
  const { contact } = site;
  const f = contact.fields;
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (res.ok && json.ok) {
        setStatus({ state: "sent" });
        form.reset();
      } else {
        setStatus({ state: "error", message: json.error ?? f.failed });
      }
    } catch {
      setStatus({ state: "error", message: f.failed });
    }
  }

  return (
    <Section id="contact" label={contact.label} headline={contact.headline} aside={contact.sub}>
      <div className="grid gap-16 pb-24 md:grid-cols-12 md:pb-32">
        <Reveal className="md:col-span-7">
          {status.state === "sent" ? (
            <div>
              <p className="font-display text-2xl font-700 text-fg">{f.sent}</p>
              <button type="button" onClick={() => setStatus({ state: "idle" })} className="label mt-6 text-fg-muted hover:text-accent">
                {f.another}
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-8 sm:grid-cols-2" noValidate>
              <label className="block">
                <span className="label text-fg-faint">{f.name}</span>
                <input name="name" required autoComplete="name" className={field} />
              </label>
              <label className="block">
                <span className="label text-fg-faint">{f.company}</span>
                <input name="company" autoComplete="organization" className={field} />
              </label>
              <label className="block">
                <span className="label text-fg-faint">{f.email}</span>
                <input name="email" type="email" required autoComplete="email" className={field} />
              </label>
              <label className="block">
                <span className="label text-fg-faint">{f.phone}</span>
                <input name="phone" type="tel" autoComplete="tel" className={field} dir="ltr" />
              </label>
              <label className="block sm:col-span-2">
                <span className="label text-fg-faint">{f.projectType}</span>
                <select name="projectType" defaultValue="" className={`${field} appearance-none`}>
                  <option value="" disabled className="bg-bg">
                    —
                  </option>
                  {f.projectTypes.map((t) => (
                    <option key={t} value={t} className="bg-bg">
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="label text-fg-faint">{f.message}</span>
                <textarea name="message" rows={4} required className={`${field} resize-none`} />
              </label>
              {/* Honeypot: hidden from people, filled by bots, rejected by the server */}
              <label className="absolute -start-[9999px] top-0 h-px w-px overflow-hidden" aria-hidden="true">
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={status.state === "sending"}
                  className="group inline-flex items-center gap-4 self-start border-b border-accent pb-2 font-display text-sm tracking-[0.22em] text-fg uppercase transition-colors duration-500 hover:text-accent disabled:opacity-50"
                >
                  {status.state === "sending" ? f.sending : f.submit}
                  <span aria-hidden className="line-logo h-px w-8 transition-all duration-500 group-hover:w-12" />
                </button>
                {status.state === "error" && (
                  <p role="alert" className="text-sm text-[#d9a46a]">
                    {status.message}
                  </p>
                )}
              </div>
            </form>
          )}
        </Reveal>

        <Reveal delay={0.2} className="grid gap-10 text-sm md:col-span-4 md:col-start-9">
          <div>
            <p className="label text-fg-faint">{contact.office.label}</p>
            <address className="mt-3 not-italic leading-relaxed text-fg-muted">
              {contact.office.lines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
          </div>
          <div>
            <p className="label text-fg-faint">{contact.phone.label}</p>
            <a href={contact.phone.href} className="mt-3 block text-fg-muted transition-colors duration-500 hover:text-accent" dir="ltr">
              {contact.phone.value}
            </a>
          </div>
          <div>
            <p className="label text-fg-faint">{contact.email.label}</p>
            <a href={contact.email.href} className="mt-3 block text-fg-muted transition-colors duration-500 hover:text-accent">
              {contact.email.value}
            </a>
          </div>
          <a
            href={contact.whatsapp.href}
            target="_blank"
            rel="noreferrer"
            className="bg-logo inline-flex items-center gap-3 self-start px-6 py-3.5 font-display text-xs tracking-[0.22em] text-bg uppercase transition-opacity duration-500 hover:opacity-85"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 1.8a8.2 8.2 0 1 1-4.2 15.3l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 0 1 12 3.8zm-3.3 4.3c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.3s1 2.7 1.1 2.9c.2.2 2 3.1 4.9 4.2 2.4.9 2.9.8 3.4.7.5 0 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4l-.5-.3-1.9-.9c-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.4 0-.5l-.9-2c-.2-.5-.4-.5-.6-.5z" />
            </svg>
            {contact.whatsapp.label}
          </a>
        </Reveal>
      </div>
    </Section>
  );
}
