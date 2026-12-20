import { Activity } from "../activity";
import Link from "next/link";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-16 border-t divider-subtle px-5 py-20 sm:px-8 md:px-12">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="font-mono text-xs tracking-widest text-[#f97316]">04 / ABOUT</p>
          <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">About me.</h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-[#cecec8]">
          <p>I’m Nikhil, a developer based in Bangalore. I like working on problems where I can see a decision play out, whether that’s a rover steering around an obstacle or an analyst following a suspicious transaction.</p>
          <p>On <Link className="text-orange-300 underline underline-offset-4" href="/projects/navigen">NAVIGEN</Link>, my team split vision and motor control across two boards. That kept the motors responding while the camera processed the next frame. It’s the kind of trade-off I enjoy figuring out.</p>
          <div className="flex flex-wrap gap-5 text-sm text-orange-300"><Link href="/writing">Engineering notes ↗</Link><Link href="/activity">Currently building ↗</Link><Link href="/explore">Milestones &amp; QR code ↗</Link></div>
          <a className="block pt-4 text-sm" href="https://github.com/nikhi20-900?tab=overview">
            <span className="font-mono text-orange-300">GitHub contributions ↗</span>
            <Activity />
          </a>
        </div>
      </div>
    </section>
  );
}
