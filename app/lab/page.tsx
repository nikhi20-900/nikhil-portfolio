import Link from "next/link";
import { Playground } from "@/components/playground";
export const metadata = { title: "Engineering playground | Nikhil Chhetri" };
export default function Lab() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-10">
      <Link href="/#selected-work" className="text-orange-300">
        ← Selected work
      </Link>
      <h1 className="mt-12 text-4xl font-black tracking-tight sm:text-6xl">
        Engineering playground
      </h1>
      <p className="my-6 max-w-2xl text-[#c6c6c0]">
        Choose a project and drag to rotate its model. These illustrations
        explain the designs. The case studies include the actual test results
        and limitations.
      </p>
      <Playground />
    </main>
  );
}
