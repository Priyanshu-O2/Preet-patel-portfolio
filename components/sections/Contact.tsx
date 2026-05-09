"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LINKS = [
  { label: "Email", value: "patel.preet.mech@gmail.com", href: "mailto:patel.preet.mech@gmail.com" },
  { label: "Phone", value: "+1 (313)-258-3158", href: "tel:+13132583158" },
  { label: "LinkedIn", value: "linkedin.com/in/preet-patel", href: "https://linkedin.com/in/preet-patel" },
  { label: "Location", value: "Dearborn, Michigan, USA", href: null },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".contact-char",
        { yPercent: 110 },
        {
          yPercent: 0, stagger: 0.015, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );
      gsap.fromTo(".contact-item",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, stagger: 0.1, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 65%" },
        }
      );
      // Checkered pattern animation
      gsap.fromTo(".checker-row",
        { opacity: 0, scaleX: 0 },
        {
          opacity: 1, scaleX: 1, stagger: 0.04, duration: 0.6, ease: "power3.out",
          scrollTrigger: { trigger: ".contact-footer", start: "top 90%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="bg-ink2 overflow-hidden">

      {/* Main contact area */}
      <div className="max-w-7xl mx-auto px-12 py-40">
        <p className="contact-item font-mono text-[10px] tracking-[5px] uppercase text-accent mb-4 flex items-center gap-4">
          <span className="w-10 h-px bg-accent" /> // Contact
        </p>

        <h2
          className="font-display leading-none mb-16"
          style={{ fontSize: "clamp(3.5rem,10vw,9rem)" }}
          aria-label="Let's Build Something"
        >
          {"LET'S BUILD".split("").map((ch, i) => (
            <span key={`a${i}`} className="inline-block overflow-hidden" style={{ lineHeight: 1.05 }}>
              <span className="contact-char inline-block">{ch === " " ? " " : ch}</span>
            </span>
          ))}
          <br />
          {"SOMETHING.".split("").map((ch, i) => (
            <span key={`b${i}`} className="inline-block overflow-hidden" style={{ lineHeight: 1.05 }}>
              <span className="contact-char inline-block text-accent">{ch}</span>
            </span>
          ))}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Quote */}
          <div className="contact-item">
            <p className="text-dim text-sm leading-loose mb-8 max-w-md border-l-2 border-accent pl-6">
              &ldquo;Success is achieved when thorough preparation meets the right opportunity.&rdquo;
            </p>
            <p className="text-dim text-sm leading-loose max-w-md">
              Open to full-time mechanical engineering roles, consulting projects, and
              collaborative design challenges — from CAD design to FEA simulation to lean manufacturing.
              I respond within 24 hours.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-6">
            {LINKS.map((link) => (
              <div key={link.label} className="contact-item group">
                {link.href ? (
                  <a href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-6 py-4 border-b border-white/[0.07] hover:border-accent/40 transition-all duration-300">
                    <span className="font-mono text-[9px] tracking-[3px] uppercase text-dim w-20 flex-shrink-0">{link.label}</span>
                    <span className="text-[#e8e8e0] text-sm group-hover:text-accent transition-colors">{link.value}</span>
                    <span className="ml-auto font-mono text-accent text-xs opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  </a>
                ) : (
                  <div className="flex items-center gap-6 py-4 border-b border-white/[0.07]">
                    <span className="font-mono text-[9px] tracking-[3px] uppercase text-dim w-20 flex-shrink-0">{link.label}</span>
                    <span className="text-[#e8e8e0] text-sm">{link.value}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Checkered footer — motorsport reference */}
      <div className="contact-footer border-t border-white/[0.07]">
        {/* Checkered pattern */}
        <div className="flex overflow-hidden" style={{ height: "8px" }}>
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className="checker-row flex-1 origin-left"
              style={{ background: i % 2 === 0 ? "#e8e8e0" : "#0a0a0b" }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-12 py-8 flex items-center justify-between flex-wrap gap-4">
          <p className="font-display text-3xl text-accent">PP</p>
          <p className="font-mono text-[9px] tracking-widest uppercase text-dim">
            © 2025 Preet Patel — Mechanical Engineer · Dearborn, Michigan
          </p>
          <a href="mailto:patel.preet.mech@gmail.com"
            className="font-mono text-[9px] tracking-widest uppercase text-dim hover:text-accent transition-colors">
            patel.preet.mech@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
