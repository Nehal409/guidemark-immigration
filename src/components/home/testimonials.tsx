"use client";

import { useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "The level of detail and strategic thinking that went into our application was remarkable. We felt supported every step of the way.",
    name: "Sarah & David M.",
    service: "Family Sponsorship",
    rating: 5,
  },
  {
    quote:
      "After a refusal from another consultant, Guidemark provided an honest assessment and a clear strategy. Our PR application was approved.",
    name: "Amit P.",
    service: "Permanent Residence",
    rating: 5,
  },
  {
    quote:
      "Professional, thorough, and genuinely caring. The evidence-based approach gave us confidence throughout the entire process.",
    name: "Maria L.",
    service: "Temporary Residence",
    rating: 5,
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl text-navy mb-4">
            What Our Clients Say
          </h2>
        </div>

        <div
          className="max-w-3xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Testimonial card */}
          <div className="relative bg-white border border-border-muted rounded-xl p-8 md:p-12">
            {/* Quote icon */}
            <Quote className="h-10 w-10 text-gold/20 mb-6" />

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: testimonials[current].rating }).map(
                (_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-gold text-gold"
                  />
                )
              )}
            </div>

            {/* Quote text */}
            <blockquote className="font-heading text-xl md:text-2xl text-navy leading-relaxed mb-8">
              &ldquo;{testimonials[current].quote}&rdquo;
            </blockquote>

            {/* Author */}
            <div>
              <p className="font-semibold text-text-primary">
                {testimonials[current].name}
              </p>
              <p className="text-sm text-text-secondary">
                {testimonials[current].service}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-border-default text-text-secondary hover:border-navy hover:text-navy transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    index === current
                      ? "bg-gold w-8"
                      : "bg-border-default hover:bg-text-secondary"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-border-default text-text-secondary hover:border-navy hover:text-navy transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Google reviews link */}
          <p className="text-center mt-6">
            <a
              href="#"
              className="text-sm text-teal hover:text-teal-light transition-colors font-medium"
            >
              Read More Reviews on Google →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
