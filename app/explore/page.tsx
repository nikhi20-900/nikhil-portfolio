import {Preferences} from "@/components/preferences";
import {Benchmark} from "@/components/evidence";
import Link from "next/link";
import Image from "next/image";
import QRCode from "qrcode";
import { siteUrl, profile } from "@/lib/site";
import { Availability } from "@/components/guide";
export const metadata = { title: "Explore Nikhil’s portfolio" };
export default async function Explore() {
  const qr = await QRCode.toDataURL(siteUrl, { width: 320, margin: 3 });
  return (
    <main className="guide-page">
      <Link href="/">← Portfolio</Link>
      <h1>Explore</h1>
      <nav className="grid sm:grid-cols-2 gap-3">
        {[
          ["Hiring studio", "/studio"],
          ["Engineering playground", "/lab"],
          ["Engineering notes", "/writing"],
          ["Compare projects", "/compare"],
          ["GitHub activity", "/activity"],
          ["Recruiter view", "/recruiter"],
          ["Résumé", "/resume"],
        ].map(([title, url]) => (
          <Link key={url} className="blueprint font-semibold" href={url}>
            {title} ↗
          </Link>
        ))}
      </nav><Preferences/><Benchmark/>
      <section className="blueprint mt-6">
        <h2>Milestones</h2>
        <p>
          Smart India Hackathon 2025 · Robotics and perception lead for the
          NAVIGEN rover demonstration.
        </p>
        <Link href="/projects/navigen">See the rover ↗</Link>
        <p>
          December 2026 · Joined Imaginext Innovations as an AI Engineer intern.
        </p>
        <Link href="/#experience">Full timeline ↗</Link>
      </section>
      <section className="blueprint mt-6 flex flex-wrap gap-6 items-center">
        <Image
          src={qr}
          unoptimized
          width={138}
          height={138}
          alt="QR code for Nikhil’s public portfolio"
        />
        <div>
          <h2>Share the portfolio</h2>
          <a href={qr} download="Nikhil-Chhetri-QR.png">
            Download QR code ↓
          </a>
          <p>{profile.location} · Open to select projects and teams.</p>
          <Availability />
        </div>
      </section>
    </main>
  );
}
