"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-current px-4 py-2 font-semibold">
      <Printer className="size-4" aria-hidden="true" /> Print or save PDF
    </button>
  );
}
