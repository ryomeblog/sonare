import { useCallback, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { cn } from "@/utils/cn";
import { formatDuration } from "@/utils/format";

interface ProgressBarProps {
  position: number;
  duration: number;
  onSeek: (position: number) => void;
  variant?: "mini" | "full";
}

export function ProgressBar({ position, duration, onSeek, variant = "full" }: ProgressBarProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [draggingValue, setDraggingValue] = useState<number | null>(null);

  const percentFromEvent = useCallback((clientX: number): number => {
    const el = trackRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    return ratio;
  }, []);

  const handlePointerDown = (e: ReactPointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const ratio = percentFromEvent(e.clientX);
    setDraggingValue(ratio * duration);
  };

  const handlePointerMove = (e: ReactPointerEvent) => {
    if (draggingValue === null) return;
    const ratio = percentFromEvent(e.clientX);
    setDraggingValue(ratio * duration);
  };

  const handlePointerUp = (e: ReactPointerEvent) => {
    if (draggingValue === null) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    onSeek(draggingValue);
    setDraggingValue(null);
  };

  const displayValue = draggingValue ?? position;
  const percent = duration > 0 ? (displayValue / duration) * 100 : 0;

  if (variant === "mini") {
    return (
      <div className="h-0.5 w-full bg-line">
        <div
          className="h-full bg-accent transition-[width] duration-75"
          style={{ width: `${percent}%` }}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div
        ref={trackRef}
        role="slider"
        aria-label="再生位置"
        aria-valuemin={0}
        aria-valuemax={duration}
        aria-valuenow={Math.floor(displayValue)}
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={cn(
          "relative cursor-pointer touch-none select-none py-2",
          draggingValue !== null && "cursor-grabbing",
        )}
      >
        <div className="h-1 w-full rounded-full bg-line">
          <div className="h-full rounded-full bg-accent" style={{ width: `${percent}%` }} />
        </div>
        <div
          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
          style={{ left: `${percent}%` }}
        />
      </div>
      <div className="flex justify-between font-mono text-[11px] text-fg-muted">
        <span>{formatDuration(displayValue)}</span>
        <span>{formatDuration(duration)}</span>
      </div>
    </div>
  );
}
