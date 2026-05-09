"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const SUBSYSTEMS = [
  {
    id: "chassis",
    label: "Chassis",
    subtitle: "Engineering & Design",
    image: "/portfolio-images/baja-chassis.png",
    bullets: [
      "Full roll-cage design in SolidWorks for driver safety and torsional rigidity",
      "ANSYS FEA — frontal, side & rear impact simulations",
      "Optimized tube gauge and layout for weight-to-strength ratio",
    ],
  },
  {
    id: "powertrain",
    label: "Powertrain",
    subtitle: "Engineering & Design",
    image: "/portfolio-images/baja-powertrain.png",
    bullets: [
      "CVT tuning, custom differential and gearbox design",
      "FEA on ring & pinion gears — contact stress and fatigue life",
      "Rear axle and hub carrier design for off-road torque loads",
    ],
  },
  {
    id: "suspension",
    label: "Suspension",
    subtitle: "Engineering & Design",
    image: "/portfolio-images/baja-suspension.png",
    bullets: [
      "Double-wishbone front & rear suspension with optimized geometry",
      "ANSYS FEA on steering knuckle, A-arms and uprights",
      "Shock spring rate selection for off-road compliance",
    ],
  },
  {
    id: "steering",
    label: "Steering",
    subtitle: "Engineering & Design",
    image: "/portfolio-images/baja-steering.png",
    bullets: [
      "Rack-and-pinion steering system with custom tie-rod geometry",
      "ANSYS FEA on steering rack — torsion and bending loads",
      "Ackermann geometry optimization for cornering performance",
    ],
  },
  {
    id: "brakes",
    label: "Brakes",
    subtitle: "Engineering & Design",
    image: "/portfolio-images/baja-brakes.png",
    bullets: [
      "Custom brake caliper and dual master-cylinder pedal box design",
      "Thermal FEA on brake rotor — heat dissipation analysis",
      "Brake bias tuning for front/rear balance on loose terrain",
    ],
  },
];

const MANUFACTURING = [
  "MIG Welding", "TIG Welding", "Fabrication",
  "CNC Lathe", "Shaper", "Milling Machine", "3D Printing",
];

export default function BajaSAE() {
  const heroRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      // Hero parallax
      if (heroRef.current) {
        gsap.to(heroRef.current.querySelector(".baja-bg-img"), {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
        // Hero text reveal
        gsap.fromTo(".baja-hero-char",
          { yPercent: 110 },
          {
            yPercent: 0, stagger: 0.015, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: heroRef.current, start: "top 80%" },
          }
        );
        gsap.fromTo(".baja-hero-meta",
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, stagger: 0.1, duration: 0.9, ease: "power3.out",
            scrollTrigger: { trigger: heroRef.current, start: "top 60%" },
          }
        );
      }

      // Subsystem panels
      const panels = sectionRef.current!.querySelectorAll(".baja-panel");
      panels.forEach((panel) => {
        // Image clip reveal
        gsap.fromTo(panel.querySelector(".baja-panel-img"),
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)", duration: 1.1, ease: "power3.out",
            scrollTrigger: { trigger: panel, start: "top 75%" },
          }
        );
        // Text stagger
        gsap.fromTo(panel.querySelectorAll(".baja-panel-item"),
          { opacity: 0, x: -40 },
          {
            opacity: 1, x: 0, stagger: 0.1, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: panel, start: "top 75%" },
          }
        );
      });

      // Results section
      gsap.fromTo(".baja-result-item",
        { scale: 0.85, opacity: 0 },
        {
          scale: 1, opacity: 1, stagger: 0.1, duration: 0.7, ease: "back.out(1.5)",
          scrollTrigger: { trigger: ".baja-results", start: "top 75%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="baja" className="bg-ink">

      {/* ── HERO ─────────────────────────────────────────────── */}
      <div ref={heroRef} className="relative h-screen flex flex-col justify-end pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/portfolio-images/baja-hero.png"
            alt="BAJA SAE Team Blackhawks"
            fill
            sizes="100vw"
            className="baja-bg-img object-cover scale-110"
            style={{ opacity: 0.35 }}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
        </div>

        <div className="relative z-10 px-12 max-w-5xl">
          {/* Ghost watermark */}
          <div className="absolute -top-8 left-0 font-display text-[20vw] leading-none text-white/[0.03] select-none pointer-events-none whitespace-nowrap">
            BAJA SAE
          </div>

          <p className="baja-hero-meta font-mono text-[10px] tracking-[5px] uppercase text-accent mb-4 flex items-center gap-4">
            <span className="w-10 h-px bg-accent" />
            Team Blackhawks · L.J.I.E.T. · 2020 – 2022
          </p>

          <h2
            className="font-display leading-none mb-6"
            style={{ fontSize: "clamp(4rem,10vw,8rem)" }}
            aria-label="BAJA SAE"
          >
            {"BAJA SAE".split("").map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden" style={{ lineHeight: 1 }}>
                <span className="baja-hero-char inline-block">{ch === " " ? " " : ch}</span>
              </span>
            ))}
          </h2>

          <div className="baja-hero-meta grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mb-8">
            {[
              ["Captain", "Team Lead"],
              ["Head", "Powertrain"],
              ["Design", "Engineer"],
              ["Rank 32", "BAJA SAE India 2023"],
            ].map(([title, sub]) => (
              <div key={title} className="border border-white/[0.07] p-3">
                <p className="font-display text-xl text-accent leading-none">{title}</p>
                <p className="font-mono text-[8px] tracking-widest uppercase text-dim mt-1">{sub}</p>
              </div>
            ))}
          </div>

          <div className="baja-hero-meta flex flex-wrap gap-2">
            {MANUFACTURING.map((m) => (
              <span key={m} className="font-mono text-[8px] tracking-widest uppercase border border-accent/30 text-accent px-3 py-1">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── SUBSYSTEMS ───────────────────────────────────────── */}
      <div className="border-t border-white/[0.05]">
        <div className="px-12 py-8 border-b border-white/[0.05]">
          <p className="font-mono text-[10px] tracking-[5px] uppercase text-dim">
            // Systems Engineering
          </p>
        </div>

        {SUBSYSTEMS.map((sub, i) => (
          <div
            key={sub.id}
            className="baja-panel grid grid-cols-1 lg:grid-cols-2 min-h-[60vh] border-b border-white/[0.05]"
          >
            {/* Image — alternates left/right */}
            <div
              className={`relative overflow-hidden ${i % 2 === 1 ? "lg:order-2" : ""}`}
              style={{ minHeight: "360px" }}
            >
              <div className="baja-panel-img absolute inset-0" style={{ clipPath: "inset(0 100% 0 0)" }}>
                <Image
                  src={sub.image}
                  alt={sub.label}
                  fill
                  sizes="50vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-ink/40 to-transparent" />
              </div>
            </div>

            {/* Text */}
            <div className={`flex flex-col justify-center px-12 py-16 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
              <p className="baja-panel-item font-mono text-[9px] tracking-[4px] uppercase text-accent mb-3">
                {String(i + 1).padStart(2, "0")} / {sub.subtitle}
              </p>
              <h3 className="baja-panel-item font-display text-6xl text-[#e8e8e0] leading-none mb-8">
                {sub.label}
              </h3>
              <ul className="space-y-4">
                {sub.bullets.map((b, j) => (
                  <li key={j} className="baja-panel-item flex items-start gap-3 text-dim text-sm leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* ── RESULTS ──────────────────────────────────────────── */}
      <div className="baja-results relative py-32 px-12 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/portfolio-images/baja-results.png"
            alt="BAJA SAE Results"
            fill
            sizes="100vw"
            className="object-cover"
            style={{ opacity: 0.15 }}
          />
          <div className="absolute inset-0 bg-ink/80" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <p className="font-mono text-[10px] tracking-[5px] uppercase text-accent mb-4">// Results</p>
          <h3 className="font-display text-7xl text-[#e8e8e0] leading-none mb-16">
            RACE RESULTS
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { val: "32", label: "Overall Rank", sub: "BAJA SAE India 2023" },
              { val: "2yr", label: "Team Captain", sub: "June 2020 – June 2022" },
              { val: "5+", label: "Trophies Won", sub: "Regional Competitions" },
            ].map((r) => (
              <div key={r.val} className="baja-result-item border border-white/[0.07] p-8 hover:border-accent/40 transition-colors">
                <p className="font-display text-6xl text-accent leading-none mb-2">{r.val}</p>
                <p className="font-mono text-xs text-[#e8e8e0] tracking-widest uppercase mb-1">{r.label}</p>
                <p className="font-mono text-[9px] text-dim tracking-wider">{r.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
