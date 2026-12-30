"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

/** "Ask an expert" pill and WhatsApp bubble, fixed at the bottom end of the screen. */
export default function FloatingActions() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-6 end-6 z-40 flex items-center gap-3 transition-all duration-700 ${
        shown ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"
      }`}
    >
      <Link
        href={site.home.expert.href}
        className="bg-logo hidden items-center gap-2 rounded-full px-5 py-3 font-display text-xs tracking-[0.18em] text-bg uppercase shadow-[0_10px_30px_rgba(0,0,0,.45)] transition-opacity duration-500 hover:opacity-85 sm:inline-flex"
      >
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-bg" />
        {site.home.expert.label}
      </Link>
      <a
        href={site.contact.whatsapp.href}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-bg shadow-[0_10px_30px_rgba(0,0,0,.45)] transition-transform duration-500 hover:scale-105"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6 fill-current">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 1.8a8.2 8.2 0 1 1-4.2 15.3l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 0 1 12 3.8zm-3.3 4.3c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.3s1 2.7 1.1 2.9c.2.2 2 3.1 4.9 4.2 2.4.9 2.9.8 3.4.7.5 0 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4l-.5-.3-1.9-.9c-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.4 0-.5l-.9-2c-.2-.5-.4-.5-.6-.5z" />
        </svg>
      </a>
    </div>
  );
}
