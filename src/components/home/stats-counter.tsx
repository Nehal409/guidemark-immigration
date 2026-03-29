"use client";

import { useEffect, useRef, useState } from "react";
import { Award, GraduationCap, Users, Star } from "lucide-react";

const stats = [
  {
    icon: Award,
    value: "RCIC",
    label: "Licensed Consultant",
  },
  {
    icon: GraduationCap,
    value: "Queen's",
    label: "University Graduate",
  },
  {
    icon: Users,
    value: "100%",
    label: "Client-First Approach",
  },
  {
    icon: Star,
    value: "5.0",
    label: "Client Rated",
    suffix: "★",
  },
];

export function StatsCounter() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-navy py-16 md:py-20 relative overflow-hidden">
      {/* Gold accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="container-site">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`text-center transition-all duration-500 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: visible ? `${index * 100}ms` : "0ms" }}
            >
              <div className="flex justify-center mb-3">
                <stat.icon className="h-6 w-6 text-gold/60" />
              </div>
              <p className="font-heading text-3xl md:text-5xl text-gold mb-2">
                {stat.value}
                {stat.suffix && (
                  <span className="text-gold/70 ml-1">{stat.suffix}</span>
                )}
              </p>
              <p className="text-xs md:text-sm uppercase tracking-wider text-text-on-dark/60 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
