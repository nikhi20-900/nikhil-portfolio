"use client";

import Link from "next/link";
import { ArrowDown, Compass, ShieldCheck, Cpu, Mail } from "lucide-react";
import { profile } from "@/lib/site";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] w-full flex flex-col justify-between px-5 sm:px-8 md:px-12 pt-32 sm:pt-40 pb-12 z-10"
    >
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 editorial-grid opacity-60 pointer-events-none -z-10" />

      {/* Hero Content Container */}
      <div className="max-w-5xl mx-auto w-full my-auto py-8 sm:py-12 relative z-10">
        {/* Eyebrow */}
        <div className="mb-6 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#f97316]" aria-hidden="true" />
          <span className="text-xs sm:text-sm font-mono tracking-widest text-[#a6a69f] uppercase">
            FULL-STACK DEVELOPMENT · AI · ROBOTICS
          </span>
        </div>

        {/* Headline — deliberate line breaks, strong editorial weight */}
        <div className="mb-8 max-w-4xl">
          <h1
            className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-black tracking-tight text-[#f5f4ef] leading-[1.05]"
          >
            I build graph-based AI tools and{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f5f4ef] via-amber-200 to-[#f97316]">
              autonomous robots.
            </span>
          </h1>
        </div>

        {/* Supporting paragraph — comfortable line length */}
        <div className="mb-10 max-w-2xl">
          <p
            className="text-base sm:text-lg md:text-xl text-[#a6a69f] font-light leading-relaxed"
          >
            I build tools that explain a fraud alert, score suspicious URLs, and show how
            a service scales under load.
          </p>
        </div>

        {/* Actions — Primary CTA & Secondary CTA */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#selected-work"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#f5f4ef] text-[#0d0f14] font-semibold text-xs sm:text-sm tracking-wider uppercase hover:bg-white active:scale-[0.98] transition-all shadow-lg shadow-black/30 cursor-pointer"
          >
            <span>Explore My Work</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>

          <Link
            href="/resume"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-[#f5f4ef] border border-white/[0.1] font-mono text-xs sm:text-sm tracking-wider uppercase transition-all cursor-pointer"
          >
            <span>View résumé</span>
          </Link>

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-[#a6a69f] transition-colors hover:bg-white/[0.06] hover:text-[#f5f4ef] sm:ml-auto sm:text-sm"
          >
            <Mail className="size-4" aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>
      </div>

      {/* Hero Bottom Telemetry Strip */}
      <div className="max-w-5xl mx-auto w-full pt-6 border-t divider-subtle grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-[11px] text-[#a6a69f]">
        <div className="flex items-center gap-2">
          <Compass className="w-3.5 h-3.5 text-[#f97316]" />
          <span>AUTONOMOUS UGV · ROS 2</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-[#84a98c]" />
          <span>GRAPH FRAUD AGENTS</span>
        </div>
        <div className="flex items-center gap-2">
          <Cpu className="w-3.5 h-3.5 text-[#f97316]" />
          <span>NEXT.JS · FASTAPI · IoT</span>
        </div>
        <div className="flex items-center justify-end text-right text-[#a6a69f]/80">
          <span>BANGALORE, IN (IST)</span>
        </div>
      </div>
    </section>
  );
}
