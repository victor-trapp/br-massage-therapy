"use client";

import { useEffect, useRef, useState } from "react";
import { business, navigation, whatsappLink } from "@/data/business";
import { ChatIcon, CloseIcon, MenuIcon, PhoneIcon } from "./icons";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 64rem)").matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="-mr-2 flex min-h-12 items-center gap-2 px-2 text-sm tracking-wide text-on-deep"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
        <span>{open ? "Close" : "Menu"}</span>
      </button>

      <div
        ref={panelRef}
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-t border-on-deep/15 bg-deep pb-8 shadow-xl shadow-black/20"
      >
        <nav aria-label="Main" className="container-page">
          <ul className="divide-y divide-on-deep/10">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-serif text-2xl text-on-deep hover:text-gold"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm bg-ivory px-6 font-medium text-forest"
            >
              <ChatIcon />
              Enquire on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={business.phone.href}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm border border-on-deep/30 px-6 text-on-deep"
            >
              <PhoneIcon />
              Call {business.phone.display}
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
