import { useState } from "react";

import sampleAfter from "@/assets/sample-after.png";
import sampleBefore from "@/assets/sample-before.png";

/** Drag-to-compare slider: original photo on the left, coloring page on the right. */
export function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md select-none overflow-hidden rounded-3xl border-2 border-foreground bg-card">
      <img
        src={sampleAfter}
        alt="Black-and-white coloring page of a child and puppy"
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />
      <img
        src={sampleBefore}
        alt="Original photo of a child and puppy"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        draggable={false}
      />
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-foreground"
        style={{ left: `${position}%` }}
        aria-hidden="true"
      >
        <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-foreground bg-primary font-display text-xs font-bold text-primary-foreground">
          ↔
        </span>
      </div>
      <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-card/90 px-3 py-1 font-display text-xs font-semibold text-foreground">
        Your photo
      </span>
      <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-primary px-3 py-1 font-display text-xs font-semibold text-primary-foreground">
        Coloring page
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label="Drag to compare your photo with the coloring page"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
