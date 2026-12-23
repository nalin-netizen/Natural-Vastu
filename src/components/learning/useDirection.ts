import { useRef, useState } from "react";
import { DIRECTION_ZONES } from "@/lib/direction-zones";

/** Selected direction plus arrow-key movement around a ring of eight buttons. */
export function useDirection(initial = 0) {
  const [index, setIndex] = useState(initial);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: React.KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + DIRECTION_ZONES.length) % DIRECTION_ZONES.length;
    setIndex(next);
    buttons.current[next]?.focus();
  }

  return { index, setIndex, buttons, onKeyDown, zone: DIRECTION_ZONES[index] ?? DIRECTION_ZONES[0]! };
}
