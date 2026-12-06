"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { recommendationData } from "./recommendationData";

const recommendations = Object.values(recommendationData);

export default function Recommendations() {
  const [selected, setSelected] = useState(0);
  const reduced = useReducedMotion();
  const move = (step: number) => {
    setSelected((current) => (current + step + recommendations.length) % recommendations.length);
  };

  return (
    <section className="p-3 sm:p-6" aria-labelledby="recommendations-title">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <h2 id="recommendations-title" className="heading-text text-2xl font-bold sm:text-3xl">Recommendations</h2>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-slate-400" aria-live="polite">{selected + 1} / {recommendations.length}</span>
          <button type="button" onClick={() => move(-1)} className="recommendation-control" aria-label="Previous recommendation" title="Previous recommendation"><ChevronLeft className="size-4" /></button>
          <button type="button" onClick={() => move(1)} className="recommendation-control" aria-label="Next recommendation" title="Next recommendation"><ChevronRight className="size-4" /></button>
        </div>
      </div>
      <div className="grid overflow-hidden rounded-md border border-white/10 bg-slate-950/70 shadow-xl backdrop-blur" aria-roledescription="carousel" aria-label="Professional recommendations">
        {recommendations.map((person, index) => (
          <motion.figure
            key={person.name}
            className={`col-start-1 row-start-1 min-w-0 p-5 sm:p-7 ${index === selected ? "pointer-events-auto" : "pointer-events-none"}`}
            initial={false}
            animate={{ opacity: index === selected ? 1 : 0, x: reduced || index === selected ? 0 : 12 }}
            transition={{ duration: reduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden={index !== selected}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${recommendations.length}`}
          >
            <Quote className="mb-5 size-7 text-cyan-200/60" aria-hidden="true" />
            <blockquote className="space-y-4 text-sm leading-7 text-slate-200 sm:text-base">
              {person.quotes.map((quote) => <p key={quote}>&ldquo;{quote}&rdquo;</p>)}
            </blockquote>
            <figcaption className="mt-7 border-t border-white/10 pt-5">
              <p className="font-semibold text-cyan-100">{person.name}</p>
              <p className="mt-1 text-sm text-slate-300">{person.role}</p>
              <p className="mt-3 text-xs leading-5 text-slate-400"><time dateTime={person.dateTime}>{person.date}</time> · {person.context}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
