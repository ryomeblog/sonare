import { motion } from "framer-motion";
import { useShallow } from "zustand/react/shallow";
import { NextIcon, PauseIcon, PlayIcon } from "@/components/ui/icons";
import { IconButton } from "@/components/ui/IconButton";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Artwork } from "@/components/player/Artwork";
import { useCurrentTrack, usePlayerStore } from "@/store/playerStore";

export function MiniPlayer() {
  const track = useCurrentTrack();
  const { isPlaying, position, toggle, next, openFullPlayer, seek } = usePlayerStore(
    useShallow((s) => ({
      isPlaying: s.isPlaying,
      position: s.position,
      toggle: s.toggle,
      next: s.next,
      openFullPlayer: s.openFullPlayer,
      seek: s.seek,
    })),
  );

  if (!track) return null;

  return (
    <motion.div
      initial={{ y: 64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 64, opacity: 0 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="absolute inset-x-0 bottom-0 z-10 border-t border-line bg-bg-elev pb-safe"
    >
      <ProgressBar position={position} duration={track.duration} onSeek={seek} variant="mini" />
      <div className="flex h-16 items-center gap-3 px-3">
        <button
          type="button"
          onClick={openFullPlayer}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
          aria-label="フルプレイヤーを開く"
        >
          <Artwork title={track.title} album={track.album} size="xs" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] text-fg">{track.title ?? track.name}</span>
            <span className="block truncate text-[11px] text-fg-muted">
              {track.artist ?? "Unknown"}
            </span>
          </span>
        </button>
        <IconButton
          icon={isPlaying ? <PauseIcon /> : <PlayIcon />}
          ariaLabel={isPlaying ? "一時停止" : "再生"}
          size="sm"
          onClick={toggle}
        />
        <IconButton icon={<NextIcon />} ariaLabel="次の曲" size="sm" onClick={next} />
      </div>
    </motion.div>
  );
}
