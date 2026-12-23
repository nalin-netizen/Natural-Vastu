import type { DirectionId } from "@/lib/direction-zones";

/** One commonly taught set of direction colours. Schools differ; awaits the consultant's approval. */
export const DIRECTION_COLOURS: Record<DirectionId, { names: string; swatches: [string, string, string] }> = {
  n: { names: "Soft greens and pale blues", swatches: ["#dbe5da", "#a9c2ab", "#6f9484"] },
  ne: { names: "Cream, white and pale yellow", swatches: ["#fbf8ee", "#f3e9c6", "#e6d28f"] },
  e: { names: "White and fresh green", swatches: ["#f4f6ee", "#cddab8", "#94ae78"] },
  se: { names: "Terracotta, saffron and coral", swatches: ["#f0c9a6", "#dd9152", "#b9582f"] },
  s: { names: "Muted red, rose and clay", swatches: ["#ecd0c4", "#c9826d", "#93463a"] },
  sw: { names: "Ochre, sand and earth brown", swatches: ["#e6d5b5", "#c4a06a", "#886239"] },
  w: { names: "White, grey and dusk blue", swatches: ["#eceded", "#bcc5cb", "#7d8f9d"] },
  nw: { names: "Off-white, silver and light grey", swatches: ["#f3f2ee", "#d8d8d3", "#adb0ac"] },
};
