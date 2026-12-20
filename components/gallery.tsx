"use client";
import { useState, type ReactNode } from "react";
import { Viewer } from "./three/viewer";
import type { SceneName } from "./three/models";

export function Gallery({
  name,
  children,
}: {
  name: SceneName;
  children: ReactNode;
}) {
  const [model, setModel] = useState(false);
  return (
    <div className="gallery">
      <div className="flex flex-wrap gap-2 mb-3">
        <button aria-pressed={model} onClick={() => setModel(true)}>
          3D concept
        </button>
        <button aria-pressed={!model} onClick={() => setModel(false)}>
          {name === "fraud-investigation-agent"
            ? "Dashboard"
            : "Project details"}
        </button>
      </div>
      {model ? (
        <figure>
          <Viewer name={name} />
        </figure>
      ) : (
        children
      )}
    </div>
  );
}
