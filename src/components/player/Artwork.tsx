import { MusicNoteIcon } from "@/components/ui/icons";
import { cn } from "@/utils/cn";

interface ArtworkProps {
  title?: string;
  album?: string;
  size?: "xs" | "sm" | "lg";
  className?: string;
}

const sizeClass = {
  xs: "h-10 w-10 text-xl",
  sm: "h-14 w-14 text-2xl",
  lg: "h-64 w-64 text-5xl",
};

function hashHue(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) h = (h * 31 + input.charCodeAt(i)) % 360;
  return h;
}

export function Artwork({ title, album, size = "xs", className }: ArtworkProps) {
  const seed = (album ?? title ?? "sonare").toLowerCase();
  const hue = hashHue(seed);
  const style = {
    background: `linear-gradient(135deg, hsl(${hue} 45% 18%), hsl(${(hue + 40) % 360} 55% 28%))`,
  };
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-md border border-line",
        sizeClass[size],
        className,
      )}
      style={style}
      aria-hidden
    >
      <span className="text-fg-muted">
        <MusicNoteIcon />
      </span>
    </div>
  );
}
