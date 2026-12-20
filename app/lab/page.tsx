import Link from "next/link";
import { Playground } from "@/components/playground";
export const metadata = {
  title: "Engineering playground | Nikhil Chhetri",
  description:
    "Investigate a synthetic fraud alert, drive a rover, compare URL scores, review meeting notes and simulate autoscaling.",
  alternates: { canonical: "/lab" },
};
export default async function Lab({
  searchParams,
}: {
  searchParams: Promise<{ project?: string }>;
}) {
  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-10">
      <Link href="/#selected-work" className="text-orange-300">
        ← Selected work
      </Link>
      <h1 className="mt-8 text-4xl font-black tracking-tight sm:text-5xl">
        Engineering playground
      </h1>
      <p className="my-5 text-[#c6c6c0]">
        Try a demo, inspect the 3D concept or open the full case study.
      </p>
      <Playground initial={(await searchParams).project} />
    </main>
  );
}
