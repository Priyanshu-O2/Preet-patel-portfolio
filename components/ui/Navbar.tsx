"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "BAJA SAE", href: "#baja" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!navRef.current) return;
    gsap.from(navRef.current, { y: -60, opacity: 0, duration: 1, ease: "expo.out", delay: 0.6 });

    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-5 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(10,10,11,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "1px solid transparent",
      }}
    >
      <a href="#hero" className="font-display text-2xl text-accent tracking-widest hover:opacity-80 transition-opacity">
        PP
      </a>
      <ul className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="font-mono text-[9px] tracking-[3px] uppercase text-dim hover:text-accent transition-colors duration-200"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="mailto:patel.preet.mech@gmail.com"
        className="hidden md:block font-mono text-[9px] tracking-widest uppercase border border-accent text-accent px-4 py-2 hover:bg-accent hover:text-ink transition-all duration-200"
      >
        Hire Me
      </a>
    </nav>
  );
}
