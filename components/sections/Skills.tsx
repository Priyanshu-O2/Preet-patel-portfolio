"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SOFTWARE = [
  { name: "SolidWorks", category: "CAD", level: 95 },
  { name: "CATIA", category: "CAD", level: 80 },
  { name: "Creo", category: "CAD", level: 75 },
  { name: "AutoCAD", category: "CAD", level: 85 },
  { name: "ANSYS", category: "FEA/CFD", level: 85 },
  { name: "Altair HyperMesh", category: "FEA/CFD", level: 70 },
  { name: "MATLAB", category: "Simulation", level: 80 },
  { name: "Simulink", category: "Simulation", level: 75 },
  { name: "IPG Automotive", category: "Simulation", level: 65 },
  { name: "Python", category: "Programming", level: 75 },
  { name: "GrabCAD", category: "Collaboration", level: 85 },
  { name: "MS Office", category: "Documentation", level: 90 },
];

const HARD_SKILLS = [
  "GD&T", "FEA / Structural Analysis", "DFM / DFA",
  "Lean Manufacturing", "MIG Welding", "TIG Welding",
  "CNC Machining", "3D Printing", "Wire Harness Design",
  "Technical Drawing", "BOM Creation", "Assembly Design",
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.fromTo(".skills-char",
        { yPercent: 110 },
        {
          yPercent: 0, stagger: 0.02, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );
      // Software cards
      gsap.fromTo(".sw-card",
        { opacity: 0, scale: 0.88, y: 20 },
        {
          opacity: 1, scale: 1, y: 0,
          stagger: { amount: 0.8, grid: "auto", from: "start" },
          duration: 0.6, ease: "power3.out",
          scrollTrigger: { trigger: ".sw-grid", start: "top 80%" },
        }
      );
      // Progress bars
      sectionRef.current!.querySelectorAll<HTMLElement>(".skill-bar").forEach((bar) => {
        const w = bar.dataset.width || "0";
        gsap.fromTo(bar, { scaleX: 0 }, {
          scaleX: 1, duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: bar, start: "top 90%" },
        });
        void w; // data-width used via inline style
      });
      // Hard skills stagger
      gsap.fromTo(".hard-skill",
        { opacity: 0, x: -20 },
        {
          opacity: 1, x: 0, stagger: 0.05, duration: 0.6, ease: "power3.out",
          scrollTrigger: { trigger: ".hard-skills-grid", start: "top 80%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="py-32 px-12 bg-ink2">
      <div className="max-w-7xl mx-auto">

        <p className="font-mono text-[10px] tracking-[5px] uppercase text-accent mb-4 flex items-center gap-4">
          <span className="w-10 h-px bg-accent" /> // Skills & Software
        </p>
        <h2
          className="font-display leading-none mb-20"
          style={{ fontSize: "clamp(3rem,8vw,7rem)" }}
          aria-label="Tools & Skills"
        >
          {"TOOLS &".split("").map((ch, i) => (
            <span key={`a${i}`} className="inline-block overflow-hidden" style={{ lineHeight: 1.1 }}>
              <span className="skills-char inline-block">{ch === " " ? " " : ch}</span>
            </span>
          ))}
          <br />
          {"SKILLS".split("").map((ch, i) => (
            <span key={`b${i}`} className="inline-block overflow-hidden" style={{ lineHeight: 1.1 }}>
              <span className="skills-char inline-block text-accent">{ch}</span>
            </span>
          ))}
        </h2>

        {/* Software proficiency grid */}
        <div className="sw-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-24">
          {SOFTWARE.map((sw) => (
            <div key={sw.name}
              className="sw-card border border-white/[0.07] p-5 hover:border-accent/40 transition-all duration-300 group">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-[#e8e8e0] text-sm font-medium leading-tight">{sw.name}</p>
                  <p className="font-mono text-[8px] tracking-widest uppercase text-dim mt-1">{sw.category}</p>
                </div>
                <span className="font-mono text-[10px] text-accent">{sw.level}%</span>
              </div>
              {/* Progress bar */}
              <div className="h-px bg-white/[0.07] overflow-hidden">
                <div
                  className="skill-bar h-full bg-accent origin-left"
                  style={{ width: `${sw.level}%`, transform: "scaleX(0)" }}
                  data-width={sw.level}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Hard skills */}
        <div>
          <p className="font-mono text-[9px] tracking-[4px] uppercase text-dim mb-6">Engineering Competencies</p>
          <div className="hard-skills-grid flex flex-wrap gap-3">
            {HARD_SKILLS.map((skill) => (
              <span key={skill}
                className="hard-skill font-mono text-[9px] tracking-widest uppercase border border-white/10 text-dim px-4 py-2 hover:border-accent hover:text-accent transition-all cursor-default">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
