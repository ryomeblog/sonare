import { cn } from "@/utils/cn";

interface EqualizerProps {
  playing: boolean;
  size?: "sm" | "md";
}

export function Equalizer({ playing, size = "sm" }: EqualizerProps) {
  const bar = size === "sm" ? "w-[3px]" : "w-1";
  const container = size === "sm" ? "h-4 gap-[2px]" : "h-6 gap-1";
  return (
    <span
      className={cn("inline-flex items-end", container)}
      role="img"
      aria-label={playing ? "再生中" : "一時停止中"}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={cn("rounded-sm bg-accent", bar, playing ? "animate-eq" : "h-1")}
          style={{
            animationDelay: `${i * 120}ms`,
          }}
        />
      ))}
    </span>
  );
}
