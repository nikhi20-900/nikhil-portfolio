import Link from "next/link";
import { Studio } from "@/components/studio";
export const metadata = { title: "Hiring studio · Nikhil Chhetri" };
export default function Page() {
  return (
    <main className="guide-page">
      <Link href="/recruiter">← Recruiter overview</Link>
      <h1>Hiring studio</h1>
      <Studio />
    </main>
  );
}
