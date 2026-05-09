"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  {
    num: "01",
    company: "Highball Fabricators",
    role: "Manufacturing Engineer",
    period: "June 2025 — Present",
    location: "South Bend, IN",
    accent: "#c8ff00",
    bgImage: "/portfolio-images/exp-highball.png",
    previewImage: "/portfolio-images/exp-highball-work.png",
    bullets: [
      "Designed 3D CAD parts, assemblies, fixtures & jigs to support fabrication operations",
      "Developed production-ready models and drawings optimized for manufacturability",
      "Implemented Lean tools: 5S, Kanban, Poka-Yoke, standardized SOPs",
      "Reduced waste & increased efficiency through line balancing and process optimization",
      "Collaborated with production teams to enhance consistency, quality and throughput",
    ],
    tags: ["SolidWorks", "Lean Mfg", "5S / Kanban", "Jigs & Fixtures", "DFM"],
  },
  {
    num: "02",
    company: "Livaq (EV ATV Startup)",
    role: "Mechanical Engineer",
    period: "Jan 2025 — June 2025",
    location: "Michigan, USA",
    accent: "#c8ff00",
    bgImage: "/portfolio-images/exp-livaq.png",
    previewImage: "/portfolio-images/exp-livaq-design.png",
    bullets: [
      "Full ATV frame & suspension design in SolidWorks — weight reduction, structural integrity",
      "Designed jigs & fixtures for precision CNC and welding operations",
      "Laser cutting, CNC Lathe, Haas 3-axis machining; MIG/TIG welding for frame assembly",
      "Developed wire harnesses using RapidHarness; soldering, crimping, electrical testing",
      "Conducted real-world handling & durability tests; created BOM and assembly docs",
    ],
    tags: ["SolidWorks", "CNC / MIG-TIG", "EV Systems", "RapidHarness", "FEA"],
  },
  {
    num: "03",
    company: "University of Michigan",
    role: "Graduate Student Instructor",
    period: "Jan 2024 — April 2024",
    location: "Dearborn, MI",
    accent: "#ffcb05",
    bgImage: "/portfolio-images/exp-uofm.png",
    previewImage: "/portfolio-images/exp-uofm.png",
    bullets: [
      "Tutored ME 260: Design Stress Analysis to 80 undergraduate students",
      "Topics: types of stress, moments, calculation of Factor of Safety (FOS)",
      "Graded 300+ assignments, exams and projects with detailed feedback",
      "Led 4 pre-exam review sessions reinforcing key stress-analysis concepts",
      "Maintained detailed records of student progress and attendance",
    ],
    tags: ["ME 260", "Stress Analysis", "FOS", "Teaching", "Mentoring"],
  },
  {
    num: "04",
    company: "Karnavati Cars AC Pvt. Ltd.",
    role: "Design Engineer",
    period: "Dec 2022 — July 2023",
    location: "Ahmedabad, India",
    accent: "#c8ff00",
    bgImage: "/portfolio-images/exp-karnavati.png",
    previewImage: "/portfolio-images/exp-karnavati.png",
    bullets: [
      "Designed radiator tanks for Suzuki Swift & Nissan Magnite using SolidWorks & AutoCAD",
      "Created detailed technical drawings and engineering documentation",
      "Designed and manufactured 20+ wooden jigs & fixtures for crimping radiator tanks",
      "Managed tolerances and material selection for strength and durability",
      "Collaborated with production teams on quality assurance and process improvement",
    ],
    tags: ["SolidWorks", "AutoCAD", "GD&T", "Jigs & Fixtures", "Automotive"],
  },
  {
    num: "05",
    company: "Maharshi Industries Pvt. Ltd.",
    role: "Mechanical Design Intern",
    period: "May 2020 — Aug 2020",
    location: "India",
    accent: "#c8ff00",
    bgImage: "/portfolio-images/exp-karnavati.png",
    previewImage: "/portfolio-images/exp-livaq-jigs.png",
    bullets: [
      "Designed a remotely operable machine for dismantling radioactive furnaces",
      "Designed robotic NDT system for welded inner seams of 2-walled storage vessels",
      "Collaborated with design teams to modify 3D models and engineering drawings",
      "Ensured ISO standards compliance and thorough documentation",
    ],
    tags: ["SolidWorks", "Robotics", "NDT", "ISO Standards", "3D Modeling"],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".exp-panel");

      // Horizontal scroll — pin section, scrub track left.
      // No snap: the scrub drives position 1-to-1 with scroll so the user
      // never gets yanked to a panel they didn't scroll to.
      const hScroll = gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${(panels.length - 1) * window.innerWidth}`,
          anticipatePin: 1,
        },
      });

      // Stagger-reveal each panel's text as it snaps into view
      panels.forEach((panel) => {
        const items = panel.querySelectorAll(".panel-item");
        gsap.fromTo(items,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, stagger: 0.08, duration: 0.6,
            scrollTrigger: {
              trigger: panel,
              containerAnimation: hScroll,
              start: "left center",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="relative h-screen overflow-hidden bg-ink">
      {/* Section header — visible behind first panel */}
      <div className="absolute top-8 left-12 z-20 flex items-center gap-6">
        <p className="font-mono text-[10px] tracking-[5px] uppercase text-accent">// Experience</p>
        <span className="font-mono text-[10px] text-dim tracking-widest">
          Scroll → to explore
        </span>
      </div>

      {/* Horizontal track */}
      <div ref={trackRef} className="flex h-full" style={{ width: `${EXPERIENCES.length * 100}vw` }}>
        {EXPERIENCES.map((exp, i) => (
          <div
            key={exp.num}
            className="exp-panel relative h-screen flex-shrink-0 overflow-hidden"
            style={{ width: "100vw" }}
          >
            {/* Full-bleed background */}
            <div className="absolute inset-0">
              <Image
                src={exp.bgImage}
                alt={exp.company}
                fill
                sizes="100vw"
                className="object-cover"
                style={{ opacity: 0.18 }}
                priority={i < 2}
                loading={i < 2 ? "eager" : "lazy"}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
            </div>

            {/* Panel number watermark */}
            <div className="absolute right-8 bottom-8 font-display text-[20vw] leading-none text-white/[0.03] select-none pointer-events-none z-0">
              {exp.num}
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center px-16 lg:px-24 max-w-[90vw]">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Left: text */}
                <div>
                  <p className="panel-item font-mono text-[9px] tracking-[5px] uppercase text-dim mb-3">
                    {exp.period} · {exp.location}
                  </p>
                  <h2 className="panel-item font-display leading-none mb-2"
                    style={{ fontSize: "clamp(2.5rem,5vw,4.5rem)", color: exp.accent }}>
                    {exp.company}
                  </h2>
                  <p className="panel-item font-mono text-sm text-[#e8e8e0] tracking-wide mb-8">
                    {exp.role}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="panel-item flex items-start gap-3 text-dim text-sm leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                          style={{ background: exp.accent }} />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="panel-item flex flex-wrap gap-2">
                    {exp.tags.map((t) => (
                      <span key={t}
                        className="font-mono text-[8px] tracking-widest uppercase border px-3 py-1 text-dim transition-colors"
                        style={{ borderColor: `${exp.accent}30` }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: image */}
                <div className="panel-item relative hidden lg:block">
                  <div className="relative overflow-hidden border border-white/[0.07]"
                    style={{ aspectRatio: "16/9" }}>
                    <Image
                      src={exp.previewImage}
                      alt={`${exp.company} work`}
                      fill
                      sizes="50vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                  </div>
                  {/* Panel indicator */}
                  <p className="font-mono text-[9px] tracking-widest uppercase text-dim mt-3 text-right">
                    {i + 1} / {EXPERIENCES.length}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom progress dots */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              {EXPERIENCES.map((_, j) => (
                <div key={j}
                  className="h-px transition-all duration-300"
                  style={{
                    width: j === i ? "32px" : "12px",
                    background: j === i ? exp.accent : "rgba(255,255,255,0.2)",
                  }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
