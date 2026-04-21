import { AnimatePresence, motion } from "framer-motion";
import { useShallow } from "zustand/react/shallow";
import {
  ChevronDownIcon,
  MoreIcon,
  NextIcon,
  PauseIcon,
  PlayIcon,
  PreviousIcon,
  RepeatIcon,
  RepeatOneIcon,
  ShuffleIcon,
  ShuffleOnIcon,
} from "@/components/ui/icons";
import { IconButton } from "@/components/ui/IconButton";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Artwork } from "@/components/player/Artwork";
import { useCurrentTrack, usePlayerStore } from "@/store/playerStore";
import { getRootPath } from "@/services/mockFolderService";
import { formatRelativePath } from "@/utils/format";
import { cn } from "@/utils/cn";

export function FullPlayer() {
  const track = useCurrentTrack();
  const {
    isOpen,
    isPlaying,
    position,
    shuffle,
    repeat,
    sourcePath,
    toggle,
    next,
    previous,
    seek,
    setShuffle,
    cycleRepeat,
    close,
  } = usePlayerStore(
    useShallow((s) => ({
      isOpen: s.isFullPlayerOpen,
      isPlaying: s.isPlaying,
      position: s.position,
      shuffle: s.shuffle,
      repeat: s.repeat,
      sourcePath: s.sourcePath,
      toggle: s.toggle,
      next: s.next,
      previous: s.previous,
      seek: s.seek,
      setShuffle: s.setShuffle,
      cycleRepeat: s.cycleRepeat,
      close: s.closeFullPlayer,
    })),
  );

  const rootPath = getRootPath();

  return (
    <AnimatePresence>
      {isOpen && track && (
        <motion.div
          key="fullplayer"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-30 flex flex-col bg-bg pt-safe pb-safe"
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 0.3 }}
          onDragEnd={(_, info) => {
            if (info.offset.y > 120) close();
          }}
        >
          <div className="flex h-14 shrink-0 items-center gap-2 px-2">
            <IconButton icon={<ChevronDownIcon />} ariaLabel="閉じる" size="sm" onClick={close} />
            <div className="min-w-0 flex-1 text-center">
              <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-fg-muted">
                NOW PLAYING FROM
              </div>
              <div className="truncate text-xs text-fg">
                {sourcePath ? formatRelativePath(sourcePath, rootPath) || "Music" : "—"}
              </div>
            </div>
            <IconButton icon={<MoreIcon />} ariaLabel="メニュー" size="sm" />
          </div>

          <div className="flex flex-1 flex-col justify-center gap-8 px-8">
            <div className="flex justify-center">
              <Artwork title={track.title} album={track.album} size="lg" />
            </div>

            <div className="text-center">
              <h2 className="font-display text-2xl italic leading-tight text-fg">
                {track.title ?? track.name}
              </h2>
              <p className="mt-2 text-sm text-fg-muted">
                {(track.artist ?? "Unknown") + (track.album ? ` — ${track.album}` : "")}
              </p>
            </div>

            <ProgressBar position={position} duration={track.duration} onSeek={seek} />

            <div className="flex items-center justify-between">
              <IconButton
                icon={shuffle ? <ShuffleOnIcon /> : <ShuffleIcon />}
                ariaLabel="シャッフル"
                size="sm"
                active={shuffle}
                onClick={() => setShuffle(!shuffle)}
              />
              <IconButton icon={<PreviousIcon />} ariaLabel="前の曲" size="md" onClick={previous} />
              <button
                type="button"
                onClick={toggle}
                aria-label={isPlaying ? "一時停止" : "再生"}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-fg text-bg text-3xl transition-transform active:scale-95"
              >
                {isPlaying ? <PauseIcon /> : <PlayIcon />}
              </button>
              <IconButton icon={<NextIcon />} ariaLabel="次の曲" size="md" onClick={next} />
              <IconButton
                icon={repeat === "one" ? <RepeatOneIcon /> : <RepeatIcon />}
                ariaLabel="リピート"
                size="sm"
                active={repeat !== "off"}
                onClick={cycleRepeat}
              />
            </div>
          </div>

          <div
            className={cn(
              "mx-auto mb-4 flex w-28 flex-col items-center gap-2 border-t border-line pt-3",
              "font-mono text-[10px] uppercase tracking-[0.2em] text-fg-muted",
            )}
          >
            <span>swipe up for queue</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
