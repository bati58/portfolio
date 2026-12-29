"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { sections } from "@/lib/profile";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [current, setCurrent] = useState<string>("about");
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const wrapper = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = sections.map(([id]) => document.getElementById(id));
    let frame = 0;
    function update() {
      frame = 0;
      const line = window.innerHeight * 0.32;
      const last =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 3;
      let id = last ? "contact" : "about";
      if (!last)
        for (const item of items) {
          if (item && item.getBoundingClientRect().top <= line) id = item.id;
        }
      setCurrent(id);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    function outside(e: Event) {
      if (e.target instanceof Node && !wrapper.current?.contains(e.target))
        setOpen(false);
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  return (
    <div className="navigation" ref={wrapper}>
      <div className="mobile-bar">
        <a className="wordmark" href="#home" onClick={() => setOpen(false)}>
          Bati Jano<span>.</span>
        </a>
        <ThemeToggle />
        <button
          ref={trigger}
          type="button"
          className="icon-button menu-toggle"
          aria-controls="sections"
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <nav
        id="sections"
        className={open ? "section-nav open" : "section-nav"}
        aria-label="Portfolio sections"
      >
        {sections.map(([id, label]) => (
          <a
            key={id}
            href={"#" + id}
            aria-current={id === current ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}
