"use client";
import Link from "next/link";
export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <main className="guide-page">
      <h1>This page couldn’t load.</h1>
      <div className="choices">
        <button onClick={retry}>Try again</button>
        <Link href="/">Return to portfolio</Link>
      </div>
    </main>
  );
}
