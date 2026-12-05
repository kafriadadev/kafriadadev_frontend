"use client";

import { useEffect, useRef, useState } from "react";
import { IconArrowRight, IconMenu2, IconX } from "@/components/icons";
import type { NavItem } from "./Navigation";

/** Shared mobile navigation used by every page with the public site header. */
export function MobileNavDrawer({
  links,
  action,
  title,
  label,
  closeLabel,
}: {
  links: NavItem[];
  action?: NavItem;
  title: string;
  label: string;
  closeLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const drawerId = "site-mobile-navigation";

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab") return;
      const drawer = document.getElementById(drawerId);
      const focusable = drawer?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        className="mobile-nav-trigger"
        aria-label={label}
        aria-expanded={open}
        aria-controls={drawerId}
        onClick={() => setOpen(true)}
      >
        <IconMenu2 size={20} aria-hidden="true" />
        <span>{label}</span>
      </button>

      {open ? (
        <div className="mobile-nav-layer">
          <button
            type="button"
            className="mobile-nav-backdrop"
            aria-label={closeLabel}
            onClick={() => setOpen(false)}
          />
          <section
            id={drawerId}
            className="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={title}
          >
            <div className="mobile-nav-drawer__head">
              <div>
                <span className="mobile-nav-drawer__eyebrow">KAFRIADA NET</span>
                <h2>{title}</h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                className="mobile-nav-close"
                aria-label={closeLabel}
                onClick={() => setOpen(false)}
              >
                <IconX size={21} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label={title} className="mobile-nav-links">
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  data-public-only={item.publicOnly ? "" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className="mobile-nav-link__icon" aria-hidden="true">{item.icon}</span>
                  <span>{item.label}</span>
                  <IconArrowRight className="mobile-nav-link__arrow" size={17} aria-hidden="true" />
                </a>
              ))}
            </nav>

            {action ? (
              <a
                href={action.href}
                data-public-only=""
                className="mobile-nav-action"
                onClick={() => setOpen(false)}
              >
                <span>{action.label}</span>
                <IconArrowRight size={18} aria-hidden="true" />
              </a>
            ) : null}
            <p className="mobile-nav-drawer__foot">Your sports identity. Your community.</p>
          </section>
        </div>
      ) : null}
    </div>
  );
}
