"use client";
import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";

gsap.registerPlugin(ScrollTrigger);

const Scene = dynamic(() => import("../canvas/Scene"), { ssr: false });

export default function Hero() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!heroRef.current || !titleRef.current) return;

    const titleAnim = gsap.fromTo(
      titleRef.current.children,
      { y: 120, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.1, duration: 1.2, ease: "expo.out", delay: 0.3 }
    );

    const st = ScrollTrigger.create({
      trigger: heroRef.current,
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => setScrollProgress(self.progress),
    });

    // Only kill THIS component's own tween and trigger — not all global triggers
    return () => {
      titleAnim.kill();
      st.kill();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-end pb-20 overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <Scene scrollProgress={scrollProgress} />
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent z-10" />

      <div className="relative z-20 max-w-5xl px-12">
        <p className="font-mono text-accent text-xs tracking-[4px] uppercase mb-6 flex items-center gap-4">
          <span className="w-10 h-px bg-accent inline-block" />
          Mechanical Engineer · MSE University of Michigan
        </p>

        <h1
          ref={titleRef}
          className="font-display leading-none mb-8"
          style={{ fontSize: "clamp(4rem,12vw,9rem)" }}
        >
          <span
            className="block text-transparent"
            style={{ WebkitTextStroke: "1.5px #e8e8e0" }}
          >
            PREET
          </span>
          <span className="block text-accent">PATEL</span>
        </h1>

        <div className="flex items-center gap-8 flex-wrap">
          <p className="max-w-sm text-dim text-sm leading-loose border-l border-white/10 pl-6">
            CAD design, FEA simulation & manufacturing. From BAJA SAE off-road
            vehicles to electric ATVs.
          </p>
          <a
            href="#experience"
            className="bg-accent text-ink font-mono text-xs tracking-widest uppercase px-8 py-4 font-bold hover:bg-accent2 hover:text-white transition-all duration-200"
          >
            View Work ↓
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 right-12 z-20 flex flex-col items-center gap-2 font-mono text-[9px] tracking-[3px] uppercase text-dim">
        <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent animate-pulse" />
        SCROLL
      </div>
    </section>
  );
}
