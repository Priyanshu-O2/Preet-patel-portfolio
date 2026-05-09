"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 3.8, suffix: "/4", label: "MSE GPA", decimals: 1 },
  { value: 3.98, suffix: "/4", label: "BE GPA", decimals: 2 },
  { value: 5, suffix: "+", label: "Companies", decimals: 0 },
  { value: 32, suffix: "", label: "BAJA SAE Rank", decimals: 0 },
];

const COMPANIES = [
  "Highball Fabricators",
  "Livaq EV",
  "Univ. of Michigan",
  "Karnavati Cars AC",
  "Maharshi Industries",
  "Team Blackhawks",
];

const TOOLS = [
  "SolidWorks", "CATIA", "Creo", "AutoCAD",
  "ANSYS", "MATLAB", "HyperMesh", "Python",
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const section = sectionRef.current;

    const ctx = gsap.context(() => {
      gsap.fromTo(".about-char",
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0, opacity: 1, stagger: 0.025, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 70%" },
        }
      );
      gsap.fromTo(".about-reveal",
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 60%" },
        }
      );
      gsap.fromTo(".about-photo",
        { clipPath: "inset(100% 0 0 0)" },
        {
          clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 65%" },
        }
      );
    }, section);

    // Counter animations — plain-object targets must live outside scoped context
    const counterTweens: gsap.core.Tween[] = [];
    if (statsRef.current) {
      const counters = statsRef.current.querySelectorAll<HTMLElement>(".stat-num");
      counters.forEach((el) => {
        const target = parseFloat(el.dataset.target || "0");
        const decimals = parseInt(el.dataset.decimals || "0");
        const obj = { val: 0 };
        const tw = gsap.to(obj, {
          val: target, duration: 2, ease: "power2.out",
          scrollTrigger: { trigger: statsRef.current, start: "top 80%", once: true },
          onUpdate: () => { el.textContent = obj.val.toFixed(decimals); },
        });
        counterTweens.push(tw);
      });
    }

    return () => {
      ctx.revert();
      counterTweens.forEach((tw) => tw.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-32 bg-ink2 overflow-hidden">
      <div className="max-w-7xl mx-auto px-12">

        {/* Section label */}
        <p className="about-reveal font-mono text-[10px] tracking-[5px] uppercase text-accent mb-6 flex items-center gap-4">
          <span className="w-12 h-px bg-accent" /> // About Me
        </p>

        {/* Heading with char split */}
        <h2 className="font-display leading-none mb-16" style={{ fontSize: "clamp(3.5rem,9vw,7rem)" }}
          aria-label="The Engineer Behind the Work">
          {"THE ENGINEER".split("").map((ch, i) => (
            <span key={`a-${i}`} className="inline-block overflow-hidden" style={{ lineHeight: 1.1 }}>
              <span className="about-char inline-block">{ch === " " ? " " : ch}</span>
            </span>
          ))}
          <br />
          {"BEHIND THE WORK".split("").map((ch, i) => (
            <span key={`b-${i}`} className="inline-block overflow-hidden" style={{ lineHeight: 1.1 }}>
              <span className="about-char inline-block text-accent">{ch === " " ? " " : ch}</span>
            </span>
          ))}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-20 items-start">

          {/* LEFT: Bio + Stats + Tools */}
          <div>
            <p className="about-reveal text-dim text-sm leading-loose mb-6 max-w-2xl">
              Passionate Mechanical Engineer with a keen focus on design and product development.
              Expert in CAD software for detailed prototypes and fixtures for automotive and industrial projects.
              Committed to delivering innovative design solutions that address complex engineering challenges —
              from BAJA SAE off-road vehicles to electric ATVs and autonomous systems.
            </p>
            <p className="about-reveal text-dim text-sm leading-loose mb-12 max-w-2xl">
              MSE in Mechanical Engineering from the <span className="text-[#e8e8e0]">University of Michigan Dearborn</span>.
              Hands-on experience across design, FEA simulation, CNC machining, MIG/TIG welding, lean manufacturing, and EV systems.
            </p>

            {/* Stats row */}
            <div ref={statsRef} className="about-reveal grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {STATS.map((s) => (
                <div key={s.label} className="border border-white/[0.07] p-5 hover:border-accent/40 transition-colors">
                  <div className="font-display text-4xl text-accent leading-none mb-1">
                    <span className="stat-num" data-target={s.value} data-decimals={s.decimals}>
                      {s.value.toFixed(s.decimals)}
                    </span>
                    <span>{s.suffix}</span>
                  </div>
                  <p className="font-mono text-[9px] tracking-widest uppercase text-dim">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Tools */}
            <div className="about-reveal mb-12">
              <p className="font-mono text-[9px] tracking-[4px] uppercase text-dim mb-4">Core Tools</p>
              <div className="flex flex-wrap gap-2">
                {TOOLS.map((t) => (
                  <span key={t}
                    className="font-mono text-[9px] tracking-widest uppercase border border-white/10 text-dim px-3 py-1.5 hover:border-accent hover:text-accent transition-all cursor-default">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Company badges */}
            <div className="about-reveal">
              <p className="font-mono text-[9px] tracking-[4px] uppercase text-dim mb-4">Experience At</p>
              <div className="flex flex-wrap gap-2">
                {COMPANIES.map((c) => (
                  <span key={c}
                    className="font-mono text-[9px] tracking-widest uppercase bg-white/[0.04] border border-white/10 text-[#e8e8e0] px-3 py-1.5">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Photo + contact */}
          <div>
            <div className="about-photo relative mb-8 overflow-hidden" style={{ clipPath: "inset(100% 0 0 0)", aspectRatio: "3/2" }}>
              <Image
                src="/portfolio-images/about.png"
                alt="Preet Patel — About"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink2/80 to-transparent" />
            </div>

            <div className="about-reveal space-y-4 border border-white/[0.07] p-6">
              <p className="font-mono text-[9px] tracking-[4px] uppercase text-accent mb-4">Contact</p>
              <a href="tel:+13132583158" className="flex items-center gap-3 group">
                <span className="w-6 h-px bg-accent/50 group-hover:bg-accent transition-colors" />
                <span className="font-mono text-xs text-dim group-hover:text-[#e8e8e0] transition-colors">
                  +1 (313)-258-3158
                </span>
              </a>
              <a href="mailto:patel.preet.mech@gmail.com" className="flex items-center gap-3 group">
                <span className="w-6 h-px bg-accent/50 group-hover:bg-accent transition-colors" />
                <span className="font-mono text-xs text-dim group-hover:text-[#e8e8e0] transition-colors">
                  patel.preet.mech@gmail.com
                </span>
              </a>
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-accent/50" />
                <span className="font-mono text-xs text-dim">Dearborn, Michigan, USA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
