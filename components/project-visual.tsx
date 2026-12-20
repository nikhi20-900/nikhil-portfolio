import { Camera, Cpu, Cog, ArrowDown, GitCompareArrows, Box } from "lucide-react";

function Diagram({ slug }: { slug: string }) {
  switch (slug) {
    case "navigen":
      return (
        <>
          <p className="flex items-center gap-2"><Camera size={18} /> Camera input</p>
          <ArrowDown size={16} />
          <div className="flex items-center gap-3 rounded-lg border border-orange-300/35 bg-orange-400/5 px-4 py-2">
            <Cpu className="shrink-0 text-orange-300" />
            <div><strong>Raspberry Pi</strong><p>OpenCV detection · Nav2 planning</p></div>
          </div>
          <ArrowDown size={16} />
          <p className="flex items-center gap-2"><Cog size={18} /> ESP32 motor control</p>
        </>
      );
    case "meeting-mind":
      return (
        <div className="space-y-3">
          <p className="border-l-2 border-[#90d9ac] pl-3"><strong>Decision 06</strong><br />Require hardware security keys.</p>
          <p className="border-l-2 border-orange-300 pl-3"><strong>New meeting</strong><br />Allow SMS codes for contractors.</p>
          <p className="flex items-center gap-2 text-orange-300"><GitCompareArrows size={18} /> Conflict flagged for review</p>
        </div>
      );
    case "phishing-url-detection":
      return (
        <div className="w-full max-w-sm">
          <p className="text-3xl font-bold">1,047 <span className="text-base font-normal">external URLs</span></p>
          <div className="my-4 flex h-4 gap-1 overflow-hidden rounded-sm" aria-hidden="true">
            <div className="bg-orange-300" style={{ flex: 547 }} />
            <div className="bg-[#90d9ac]" style={{ flex: 500 }} />
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-orange-300">547 phishing</span>
            <span className="text-[#90d9ac]">500 legitimate</span>
          </div>
        </div>
      );
    case "scaling-lunch-rush":
      return (
        <div className="grid gap-5">
          {[1, 5].map(count => (
            <div key={count}>
              <p>{count === 1 ? "Before load · 1 replica" : "Under k6 load · 5 replicas"}</p>
              <div className="mt-2 flex gap-2 text-orange-300" aria-hidden="true">
                {Array.from({ length: count }, (_, i) => <Box size={28} key={i} />)}
              </div>
            </div>
          ))}
        </div>
      );
  }
}

const labels: Record<string, string> = {
  navigen: "Rover architecture",
  "meeting-mind": "Example conflict",
  "phishing-url-detection": "Benchmark composition",
  "scaling-lunch-rush": "Local autoscaling test",
};

export function ProjectVisual({ slug }: { slug: string }) {
  if (!labels[slug]) return null;
  return (
    <figure className="rounded-xl border border-white/10 bg-[#0d1016]">
      <figcaption className="border-b border-white/10 px-4 py-3 font-mono text-xs uppercase tracking-wider text-[#c6c6c0]">{labels[slug]}</figcaption>
      <div className="editorial-grid flex min-h-52 flex-col items-center justify-center gap-1 p-4 text-sm text-[#f5f4ef]">
        <Diagram slug={slug} />
      </div>
    </figure>
  );
}
