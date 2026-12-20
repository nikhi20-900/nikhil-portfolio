import { profile,siteUrl } from "@/lib/site";
import type { Metadata } from "next";

import { SmoothScrollProvider } from "@/components/ui/smooth-scroll";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { NavbarEditorial } from "@/components/ui/navbar-editorial";
import { CommandPalette } from "@/components/ui/command-palette";

import { HeroSection } from "@/components/sections/hero-section";
import { WorkSection } from "@/components/sections/work-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { AboutSection } from "@/components/sections/about-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ContactSection } from "@/components/sections/contact-section";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <SmoothScrollProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Person","@id":siteUrl+"/#nikhil",name:profile.name,url:siteUrl,jobTitle:"AI Engineer Intern",worksFor:{"@type":"Organization",name:"Imaginext Innovations Private Limited"},sameAs:[profile.github,profile.linkedin],knowsAbout:["Applied AI","Robotics","Full-stack development"]})}}/>
      {/* Persistent Custom Cursor */}
      <CustomCursor />

      {/* Tactile Noise/Grain Overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-30 bg-grain opacity-40 mix-blend-overlay"
        aria-hidden="true"
      />

      {/* Subtle Architectural Grid */}
      <div
        className="fixed inset-0 pointer-events-none z-0 editorial-grid opacity-60"
        aria-hidden="true"
      />



      {/* Persistent Minimal Editorial Top Navigation */}
      <NavbarEditorial />

      {/* Global ⌘K Command Palette with Terminal Mode */}
      <CommandPalette />

      {/* Main Editorial Document Flow */}
      <main className="relative z-10 w-full min-h-screen flex flex-col">
        {/* HERO SECTION */}
        <HeroSection />

        {/* 01. SELECTED WORK */}
        <WorkSection />

        {/* 02. TECHNICAL CAPABILITIES */}
        <SkillsSection />

        {/* 03. EXPERIENCE & JOURNEY */}
        <ExperienceSection />

        {/* 04. ABOUT */}
        <AboutSection />

        {/* 05. CONTACT & QUIET FOOTER */}
        <ContactSection />
      </main>
    </SmoothScrollProvider>
  );
}
