"use client";

import {Tour} from "../journey";
import { Viewer } from "@/components/three/viewer";
import Link from "next/link";
import { ArrowDown, Compass, ShieldCheck, Cpu, Mail } from "lucide-react";
import { profile } from "@/lib/site";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[82svh] w-full flex flex-col justify-between px-5 sm:px-8 md:px-12 pt-24 sm:pt-32 pb-12 z-10"
    >
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 editorial-grid opacity-60 pointer-events-none -z-10" />

      {/* Hero Content Container */}
      <div className="max-w-6xl mx-auto w-full my-auto py-6 sm:py-10 relative z-10 grid items-center gap-6 lg:grid-cols-[1.06fr_1fr]">
        <div>
          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-3">
            <span
              className="w-2 h-2 rounded-full bg-[#90d9ac]"
              aria-hidden="true"
            />
            <span className="text-xs sm:text-sm font-mono tracking-widest text-[#c6c6c0] uppercase">
              Currently at Imaginext
            </span>
          </div>

          {/* Headline — deliberate line breaks, strong editorial weight */}
          <div className="mb-6 max-w-4xl text-balance">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[clamp(3.2rem,4.45vw,4rem)] font-black tracking-tight text-[#f5f4ef] leading-[1.05]">
              I build AI agents,{" "}
              <span className="hero-accent">autonomous robots and scalable software.</span>
            </h1>
          </div>

          {/* Supporting paragraph — comfortable line length */}
          <div className="mb-6 sm:mb-10 max-w-2xl">
            <p className="text-base sm:text-lg md:text-xl text-[#c6c6c0] font-normal leading-relaxed">
              I’m Nikhil Chhetri, an AI Engineer intern at Imaginext Innovations. My projects range from full-stack fraud investigation tools to autonomous rovers.
            </p>
          </div>

          {/* Actions — Primary CTA & Secondary CTA */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#selected-work"
              onPointerMove={(event) => {
                if (
                  event.pointerType !== "mouse" ||
                  matchMedia("(prefers-reduced-motion: reduce)").matches
                )
                  return;
                const rect = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.translate = `${(event.clientX - rect.left - rect.width / 2) * 0.08}px ${(event.clientY - rect.top - rect.height / 2) * 0.15}px`;
              }}
              onPointerLeave={(event) => {
                event.currentTarget.style.translate = "";
              }}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full bg-[#f5f4ef] text-[#0d0f14] font-semibold text-xs sm:text-sm tracking-wider uppercase hover:bg-white active:scale-[0.98] transition-all shadow-lg shadow-black/30 cursor-pointer"
            >
              <span>Explore My Work</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>

            <Link
              href="/resume"
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-[#f5f4ef] border border-white/[0.1] font-mono text-xs sm:text-sm tracking-wider uppercase transition-all cursor-pointer"
            >
              <span>View résumé</span>
            </Link>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-3.5 font-mono text-xs uppercase tracking-wider text-[#c6c6c0] transition-colors hover:bg-white/[0.06] hover:text-[#f5f4ef] sm:text-sm"
            >
              <Mail className="size-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
            <Link className="text-orange-300 hover:underline" href="/lab">AI &amp; Robotics Lab →</Link><Tour/>
            <Link className="underline underline-offset-4" href="/recruiter">Recruiter view</Link>
          </div>
        </div>
        <div className="rover-spot" onPointerMove={e=>{const b=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--light-x",(e.clientX-b.left)+"px");e.currentTarget.style.setProperty("--light-y",(e.clientY-b.top)+"px")}}>
          <Viewer name="navigen" hero />
          <Link
            className="mx-auto mt-2 block w-fit font-mono text-xs text-[#a6a69f] hover:underline"
            href="/projects/navigen"
          >
            NAVIGEN · Rover concept ↗
          </Link>
        </div>
      </div>

      {/* Hero Bottom Telemetry Strip */}
      <div className="max-w-6xl mx-auto w-full pt-6 border-t divider-subtle grid grid-cols-2 sm:grid-cols-4 gap-x-2 gap-y-4 font-mono text-[11px] text-[#c6c6c0]">
        <div className="flex items-center gap-2">
          <Compass className="w-3.5 h-3.5 text-[#f97316]" />
          <span>SIH 2025 · ROVER DEMO</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-[#84a98c]" />
          <span>6 FRAUD DETECTORS</span>
        </div>
        <div className="flex items-center gap-2">
          <Cpu className="w-3.5 h-3.5 text-[#f97316]" />
          <span>1 → 5 PODS · LOCAL TEST</span>
        </div>
        <div className="flex items-center sm:justify-end sm:text-right text-[#c6c6c0]/80">
          <span>BANGALORE, IN</span>
        </div>
      </div>
    </section>
  );
}
