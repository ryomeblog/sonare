import type { Track } from "@/types";
import { Equalizer } from "@/components/player/Equalizer";
import { formatDuration, formatTrackNumber } from "@/utils/format";
import { cn } from "@/utils/cn";

interface TrackRowProps {
  track: Track;
  index: number;
  isPlaying: boolean;
  isPaused?: boolean;
  onClick: (track: Track, index: number) => void;
}

export function TrackRow({ track, index, isPlaying, isPaused, onClick }: TrackRowProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(track, index)}
      className={cn(
        "relative flex h-[60px] w-full items-center gap-3 border-b border-line pl-6 pr-4 text-left transition-colors",
        "hover:bg-bg-elev active:bg-bg-card",
        isPlaying && "bg-bg-elev",
      )}
    >
      {isPlaying && <span className="absolute inset-y-0 left-0 w-[3px] bg-accent" aria-hidden />}
      <span className="w-6 font-mono text-[11px] text-fg-dim">
        {isPlaying ? <Equalizer playing={!isPaused} /> : formatTrackNumber(index)}
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn("block truncate text-[14px]", isPlaying ? "text-accent" : "text-fg")}>
          {track.title ?? track.name}
        </span>
        {track.artist && (
          <span className="block truncate text-[12px] text-fg-muted">{track.artist}</span>
        )}
      </span>
      <span className="font-mono text-[11px] text-fg-muted">{formatDuration(track.duration)}</span>
    </button>
  );
}
