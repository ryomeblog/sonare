import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { AppHeader } from "@/components/layout/AppHeader";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { IconButton } from "@/components/ui/IconButton";
import { SettingsIcon } from "@/components/ui/icons";
import { FolderRow } from "@/components/folder/FolderRow";
import { TrackRow } from "@/components/folder/TrackRow";
import { getFolderContents, getRootPath } from "@/services/mockFolderService";
import { usePlayerStore, useCurrentTrack } from "@/store/playerStore";
import { useAppStore } from "@/store/appStore";
import { Button } from "@/components/ui/Button";
import type { SubFolder, Track } from "@/types";

export function FolderView() {
  const navigate = useNavigate();
  const params = useParams();
  const rootPath = getRootPath();

  const splat = params["*"] ?? "";
  const currentPath = splat ? `/${splat}` : rootPath;

  const contents = useMemo(() => getFolderContents(currentPath), [currentPath]);

  const permissionStatus = useAppStore((s) => s.permissionStatus);
  const currentTrack = useCurrentTrack();
  const { isPlaying, playFromFolder } = usePlayerStore(
    useShallow((s) => ({
      isPlaying: s.isPlaying,
      playFromFolder: s.playFromFolder,
    })),
  );

  const handleBack = () => {
    if (currentPath === rootPath) return;
    const parent = currentPath.substring(0, currentPath.lastIndexOf("/"));
    navigate(`/browse${parent || rootPath}`, { replace: false });
  };

  const handleFolderClick = (folder: SubFolder) => {
    navigate(`/browse${folder.path}`);
  };

  const handleTrackClick = (_track: Track, index: number) => {
    if (!contents) return;
    playFromFolder(contents.tracks, index, currentPath);
  };

  if (permissionStatus === "denied" && !contents) {
    return <FolderEmptyPermission />;
  }

  if (!contents) {
    return (
      <div className="flex h-full flex-col bg-bg">
        <AppHeader
          showBackButton={currentPath !== rootPath}
          onBack={handleBack}
          title="フォルダが見つかりません"
        />
        <div className="flex flex-1 items-center justify-center p-6 text-center text-sm text-fg-muted">
          このフォルダは存在しません
        </div>
      </div>
    );
  }

  const showAtRoot = currentPath === rootPath;
  const hasSubfolders = contents.subfolders.length > 0;
  const hasTracks = contents.tracks.length > 0;

  return (
    <div className="flex h-full flex-col bg-bg">
      <AppHeader
        showBackButton={!showAtRoot}
        onBack={handleBack}
        actions={
          <IconButton
            icon={<SettingsIcon />}
            ariaLabel="設定"
            size="sm"
            onClick={() => navigate("/settings")}
          />
        }
      >
        <Breadcrumb
          path={currentPath}
          rootPath={rootPath}
          onSegmentClick={(p) => navigate(`/browse${p}`)}
        />
      </AppHeader>

      <div className="flex-1 overflow-y-auto" style={{ paddingBottom: currentTrack ? 80 : 0 }}>
        {hasSubfolders && (
          <>
            <SectionLabel>FOLDERS</SectionLabel>
            <ul>
              {contents.subfolders.map((folder) => (
                <li key={folder.path}>
                  <FolderRow folder={folder} onClick={handleFolderClick} />
                </li>
              ))}
            </ul>
          </>
        )}

        {hasTracks && (
          <>
            <SectionLabel>TRACKS</SectionLabel>
            <ul>
              {contents.tracks.map((track, idx) => {
                const isCurrent = currentTrack?.uri === track.uri;
                return (
                  <li key={track.uri}>
                    <TrackRow
                      track={track}
                      index={idx}
                      isPlaying={isCurrent}
                      isPaused={isCurrent && !isPlaying}
                      onClick={handleTrackClick}
                    />
                  </li>
                );
              })}
            </ul>
          </>
        )}

        {!hasSubfolders && !hasTracks && (
          <div className="flex h-64 items-center justify-center px-6 text-center text-sm text-fg-muted">
            このフォルダには音楽ファイルがありません
          </div>
        )}
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-9 items-center bg-bg px-6 font-mono text-[10px] uppercase tracking-[0.2em] text-fg-dim">
      {children}
    </div>
  );
}

function FolderEmptyPermission() {
  const navigate = useNavigate();
  return (
    <div className="flex h-full flex-col bg-bg">
      <AppHeader title="Sonare" />
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-sm text-fg-muted">音楽を表示するには権限が必要です</p>
        <Button onClick={() => navigate("/permission")}>許可する</Button>
      </div>
    </div>
  );
}
