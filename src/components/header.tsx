"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { type KeyboardEvent, useEffect, useState } from "react";
import { trialRequestWhatsAppUrl } from "@/config/contact";
import { nav } from "@/config/navigation";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleFromKeyboard = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen((value) => !value);
    }
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="nav">
        <div className="shell nav-inner">
          <Link className="brand" href="/" prefetch={false}>
            <i />
            Zenora IPTV
          </Link>
          <nav className="nav-links" aria-label="Primary navigation">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} prefetch={false}>
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            className="btn primary desktop-cta"
            href={trialRequestWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
          >
            Get Trial
          </a>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="mobile-navigation"
            aria-expanded={open}
            className="menu"
            onClick={() => setOpen(!open)}
            onKeyDown={toggleFromKeyboard}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`mobile-panel ${open ? "open" : ""}`}
      >
        {nav.map((item) => (
          <Link
            onClick={() => setOpen(false)}
            key={item.href}
            href={item.href}
            prefetch={false}
          >
            {item.label}
          </Link>
        ))}
        <a
          onClick={() => setOpen(false)}
          className="btn primary"
          href={trialRequestWhatsAppUrl()}
          target="_blank"
          rel="noreferrer"
        >
          Get Trial
        </a>
      </nav>
    </>
  );
}
