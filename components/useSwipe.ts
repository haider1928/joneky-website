import { useRef } from "react";

// Sideways finger swipe. Vertical scrolling is left to the browser (set touch-action: pan-y).
export function useSwipe(onEnd: (dx: number) => void, onDrag?: (dx: number, el: HTMLElement) => void) {
  const from = useRef<{ x: number; y: number; live: boolean } | null>(null);
  const swiped = useRef(false);
  const finish = (e: React.PointerEvent<HTMLElement>) => {
    const s = from.current;
    from.current = null;
    if (!s?.live) return;
    onDrag?.(0, e.currentTarget);
    swiped.current = true;
    if (e.type === "pointerup") onEnd(e.clientX - s.x);
  };
  return {
    onPointerDown: (e: React.PointerEvent) => {
      swiped.current = false;
      from.current = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY, live: false };
    },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      const s = from.current;
      if (!s) return;
      const dx = e.clientX - s.x;
      if (!s.live && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(e.clientY - s.y)) {
        s.live = true;
        e.currentTarget.setPointerCapture(e.pointerId);
      }
      if (s.live) onDrag?.(dx, e.currentTarget);
    },
    onPointerUp: finish,
    onPointerCancel: finish,
    // A swipe must not also open the card under the finger.
    onClickCapture: (e: React.MouseEvent) => {
      if (!swiped.current) return;
      swiped.current = false;
      e.preventDefault();
      e.stopPropagation();
    },
  };
}
