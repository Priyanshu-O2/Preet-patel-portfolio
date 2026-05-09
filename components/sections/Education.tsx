"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EDUCATION = [
  {
    degree: "Master of Science in Engineering",
    field: "Mechanical Engineering",
    school: "University of Michigan Dearborn",
    dept: "College of Engineering and Computer Science",
    location: "Michigan, USA",
    intake: "Fall 2023",
    grad: "April 2025",
    gpa: "3.8 / 4.0",
    accent: "#ffcb05",
    courses: [
      "ME 518 — Advanced Engineering Analysis",
      "ME 547 — Powertrains I",
      "ME 548 — Vehicle Dynamics",
      "ME 510 — Finite Element Method",
      "ME 558 — Fracture and Fatigue in Design",
      "ME 578 — Advanced Vehicle Energy Systems",
      "ME 553 — Structural Design & CAE for EV Batteries",
      "ME 559 — Battery Materials, Mfg & Recycling",
      "ME 566 — Vehicle Thermal Management",
    ],
  },
  {
    degree: "Bachelor of Engineering",
    field: "Mechanical Engineering",
    school: "Gujarat Technological University",
    dept: "L.J. Institute of Engineering & Technology",
    location: "Ahmedabad, India",
    intake: "Fall 2019",
    grad: "April 2023",
    gpa: "3.98 / 4.0",
    accent: "#c8ff00",
    courses: [
      "Fundamental of Machine Design",
      "Design of Machine Elements",
      "CAD/CAM/CIM",
      "Engineering Graphics and Design",
      "Material Science & Metallurgy",
      "Advanced Manufacturing Processes",
      "Quality & Reliability Engineering",
      "Rapid Prototyping",
      "Industry 4.0",
    ],
  },
];

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".edu-char",
        { yPercent: 110 },
        {
          yPercent: 0, stagger: 0.02, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );
      gsap.fromTo(".edu-card",
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, stagger: 0.2, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: ".edu-grid", start: "top 80%" },
        }
      );
      gsap.fromTo(".edu-course",
        { opacity: 0, x: -20 },
        {
          opacity: 1, x: 0, stagger: 0.04, duration: 0.5, ease: "power3.out",
          scrollTrigger: { trigger: ".edu-grid", start: "top 70%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="education" className="py-32 px-12 bg-ink">
      <div className="max-w-7xl mx-auto">

        <p className="font-mono text-[10px] tracking-[5px] uppercase text-accent mb-4 flex items-center gap-4">
          <span className="w-10 h-px bg-accent" /> // Education
        </p>
        <h2
          className="font-display leading-none mb-20"
          style={{ fontSize: "clamp(3rem,8vw,7rem)" }}
          aria-label="Academic Foundation"
        >
          {"ACADEMIC".split("").map((ch, i) => (
            <span key={`a${i}`} className="inline-block overflow-hidden" style={{ lineHeight: 1.1 }}>
              <span className="edu-char inline-block">{ch}</span>
            </span>
          ))}
          <br />
          {"FOUNDATION".split("").map((ch, i) => (
            <span key={`b${i}`} className="inline-block overflow-hidden" style={{ lineHeight: 1.1 }}>
              <span className="edu-char inline-block text-accent">{ch}</span>
            </span>
          ))}
        </h2>

        <div className="edu-grid grid grid-cols-1 lg:grid-cols-2 gap-8">
          {EDUCATION.map((edu) => (
            <div key={edu.school}
              className="edu-card border border-white/[0.07] hover:border-white/20 transition-all duration-500 overflow-hidden">
              {/* Header bar */}
              <div className="h-1" style={{ background: edu.accent }} />

              <div className="p-10">
                {/* Meta */}
                <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                  <div>
                    <p className="font-mono text-[9px] tracking-[4px] uppercase text-dim">{edu.intake} — {edu.grad}</p>
                    <p className="font-mono text-[9px] tracking-wider text-dim">{edu.location}</p>
                  </div>
                  <div className="font-display text-3xl" style={{ color: edu.accent }}>
                    {edu.gpa}
                  </div>
                </div>

                {/* Degree */}
                <p className="font-mono text-[9px] tracking-[4px] uppercase mb-1" style={{ color: edu.accent }}>
                  {edu.field}
                </p>
                <h3 className="font-display text-4xl text-[#e8e8e0] leading-none mb-2">
                  {edu.degree}
                </h3>
                <p className="font-mono text-[9px] tracking-wider text-dim mb-1">{edu.school}</p>
                <p className="font-mono text-[9px] tracking-wider text-dim mb-8">{edu.dept}</p>

                {/* Courses */}
                <div className="border-t border-white/[0.07] pt-6">
                  <p className="font-mono text-[9px] tracking-[3px] uppercase text-dim mb-4">Coursework</p>
                  <ul className="space-y-2">
                    {edu.courses.map((c) => (
                      <li key={c} className="edu-course flex items-center gap-2 text-dim text-xs leading-relaxed">
                        <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: edu.accent }} />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
