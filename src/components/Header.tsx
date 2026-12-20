"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AgintXLogo from "./AgintXLogo";
import Arrow from "./Arrow";
import s from "./Header.module.css";

const links = [
  ["/platform", "Platform"],
  ["/solutions", "Solutions"],
  ["/pricing", "Pricing"],
  ["/docs", "Docs"],
];

const examples = [
  ["/#workflow", "Interactive workflow"],
  ["/rfp-finder", "RFP Finder"],
  ["/solutions/healthcare", "Healthcare demos"],
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [examplesOpen, setExamplesOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const examplesBtn = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  function close() {
    setOpen(false);
    setExamplesOpen(false);
  }

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (examplesOpen) examplesBtn.current?.focus();
      else if (open) menu.current?.focus();
      close();
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("popstate", close);
    };
  }, [open, examplesOpen]);

  return (
    <header
      ref={header}
      className={s.header}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <div className={`container-wide ${s.inner}`}>
        <Link href="/" aria-label="AgintX home" onClick={close}>
          <AgintXLogo />
        </Link>
        <button
          className={s.menu}
          ref={menu}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="main-nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
        <nav id="main-nav" className={s.nav} aria-label="Main" data-open={open}>
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              aria-current={
                path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined
              }
            >
              {label}
            </Link>
          ))}
          <div
            className={s.examples}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setExamplesOpen(false);
            }}
          >
            <button
              ref={examplesBtn}
              aria-expanded={examplesOpen}
              aria-controls="examples"
              onClick={() => setExamplesOpen(!examplesOpen)}
            >
              Demos{" "}
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                <path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
            </button>
            <div id="examples" className={s.popover} data-open={examplesOpen}>
              {examples.map(([href, label]) => (
                <Link key={href} href={href} onClick={close}>
                  {label}
                  <Arrow size={15} />
                </Link>
              ))}
            </div>
          </div>
        </nav>
        <Link className={`btn btn-sm ${s.demo}`} href="/demo" onClick={close}>
          Request a demo <Arrow size={16} />
        </Link>
      </div>
    </header>
  );
}
