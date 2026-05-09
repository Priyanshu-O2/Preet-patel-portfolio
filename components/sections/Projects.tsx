"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    num: "01",
    title: "Autonomous RC Car",
    subtitle: "Research Assistant — Autonomous Vehicle",
    scale: "1/10th scale development vehicle",
    image: "/portfolio-images/project-rccar.png",
    image2: "/portfolio-images/project-rccar2.png",
    tags: ["LiDAR", "Intel RealSense D435", "NVIDIA Jetson TX2", "VESC", "11.1V LiPO"],
    systems: [
      { name: "Perception", desc: "Intel RealSense D435 depth camera + LiDAR for environment mapping" },
      { name: "State Estimation", desc: "Extended Kalman Filter (EKF) for vehicle state estimation" },
      { name: "Lane Keeping", desc: "LKA-MPC controller with Kalman Filter for lane tracking" },
      { name: "Adaptive Cruise", desc: "ACC-MPC with LiDAR for speed and following distance control" },
      { name: "Drive System", desc: "VESC electronic speed controller for motor torque commands" },
    ],
  },
];

const CERTS = [
  { title: "EV Engineering Adv. Job Simulation", org: "Ford Motor Company" },
  { title: "Engineering Drawing for Manufacturing", org: "Online Certification" },
  { title: "EV Battery Management System", org: "Technical Course" },
  { title: "MATLAB Onramp + Simulink Onramp", org: "MathWorks" },
  { title: "Programming for Everybody (Python)", org: "University of Michigan" },
  { title: "Data Processing & Visualization (Python)", org: "University of Michigan" },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      // Heading chars
      gsap.fromTo(".proj-char",
        { yPercent: 110 },
        {
          yPercent: 0, stagger: 0.02, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: ".proj-heading", start: "top 80%" },
        }
      );
      // RC car image reveal
      gsap.fromTo(".proj-img-main",
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)", duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: ".proj-img-main", start: "top 80%" },
        }
      );
      // Systems list
      gsap.fromTo(".proj-system",
        { opacity: 0, x: -40 },
        {
          opacity: 1, x: 0, stagger: 0.1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ".proj-systems", start: "top 80%" },
        }
      );
      // Certs
      gsap.fromTo(".cert-item",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, stagger: 0.08, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: ".certs-grid", start: "top 80%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const proj = PROJECTS[0];

  return (
    <section ref={sectionRef} id="projects" className="bg-surface">

      {/* ── RC CAR PROJECT ─────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-12 py-32">

        <div className="proj-heading mb-20">
          <p className="font-mono text-[10px] tracking-[5px] uppercase text-accent mb-4 flex items-center gap-4">
            <span className="w-10 h-px bg-accent" /> // Projects
          </p>
          <h2
            className="font-display leading-none"
            style={{ fontSize: "clamp(3rem,8vw,7rem)" }}
            aria-label="Projects"
          >
            {"WHAT I'VE".split("").map((ch, i) => (
              <span key={`a${i}`} className="inline-block overflow-hidden" style={{ lineHeight: 1.1 }}>
                <span className="proj-char inline-block">{ch === " " ? " " : ch}</span>
              </span>
            ))}
            <br />
            {"BUILT".split("").map((ch, i) => (
              <span key={`b${i}`} className="inline-block overflow-hidden" style={{ lineHeight: 1.1 }}>
                <span className="proj-char inline-block text-accent">{ch}</span>
              </span>
            ))}
          </h2>
        </div>

        {/* Project card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-32">

          {/* Left — images */}
          <div>
            <div className="proj-img-main relative overflow-hidden mb-4 border border-white/[0.07]"
              style={{ aspectRatio: "16/10", clipPath: "inset(0 0 100% 0)" }}>
              <Image src={proj.image} alt={proj.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
              <div className="absolute bottom-4 left-4 font-mono text-[9px] tracking-widest uppercase text-accent">
                {proj.scale}
              </div>
            </div>
            <div className="relative overflow-hidden border border-white/[0.07]"
              style={{ aspectRatio: "16/8" }}>
              <Image src={proj.image2} alt="RC Car system diagram" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
            </div>
          </div>

          {/* Right — content */}
          <div>
            <p className="font-mono text-[9px] tracking-[5px] uppercase text-accent mb-3">{proj.num}</p>
            <h3 className="font-display text-5xl text-[#e8e8e0] leading-none mb-2">{proj.title}</h3>
            <p className="font-mono text-xs text-dim tracking-widest mb-8">{proj.subtitle}</p>

            <div className="flex flex-wrap gap-2 mb-10">
              {proj.tags.map((t) => (
                <span key={t} className="font-mono text-[8px] tracking-widest uppercase border border-accent/30 text-accent px-3 py-1">
                  {t}
                </span>
              ))}
            </div>

            <div className="proj-systems space-y-4">
              <p className="font-mono text-[9px] tracking-[4px] uppercase text-dim mb-4">System Architecture</p>
              {proj.systems.map((s) => (
                <div key={s.name} className="proj-system border-l-2 border-accent/30 pl-4 hover:border-accent transition-colors">
                  <p className="font-mono text-xs text-[#e8e8e0] tracking-wide mb-1">{s.name}</p>
                  <p className="text-dim text-xs leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── CERTIFICATIONS ───────────────────────────────── */}
        <div>
          <p className="font-mono text-[10px] tracking-[5px] uppercase text-accent mb-3 flex items-center gap-4">
            <span className="w-10 h-px bg-accent" /> // Certifications
          </p>
          <h3 className="font-display text-5xl text-[#e8e8e0] leading-none mb-12">CREDENTIALS</h3>

          <div className="certs-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CERTS.map((c, i) => (
              <div key={i}
                className="cert-item border border-white/[0.07] p-6 hover:border-accent/40 transition-all duration-300 group">
                <div className="w-8 h-px bg-accent mb-4 group-hover:w-12 transition-all duration-300" />
                <p className="text-[#e8e8e0] text-sm leading-snug mb-2">{c.title}</p>
                <p className="font-mono text-[9px] tracking-widest uppercase text-dim">{c.org}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
