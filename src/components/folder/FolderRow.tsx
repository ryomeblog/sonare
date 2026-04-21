import type { SubFolder } from "@/types";
import { ChevronRightIcon, FolderIcon } from "@/components/ui/icons";

interface FolderRowProps {
  folder: SubFolder;
  onClick: (folder: SubFolder) => void;
}

export function FolderRow({ folder, onClick }: FolderRowProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(folder)}
      className="flex h-14 w-full items-center gap-3 border-b border-line px-6 text-left transition-colors hover:bg-bg-elev active:bg-bg-card"
    >
      <span className="text-xl text-accent" aria-hidden>
        <FolderIcon />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] text-fg">{folder.name}</span>
        <span className="block truncate font-mono text-[11px] text-fg-muted">
          {folder.trackCount} tracks
        </span>
      </span>
      <span className="text-fg-dim" aria-hidden>
        <ChevronRightIcon />
      </span>
    </button>
  );
}
