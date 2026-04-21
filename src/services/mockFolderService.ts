import libraryData from "@/mock/library.json";
import storagesData from "@/mock/storages.json";
import type { FolderContents, MusicStorage, SubFolder, Track } from "@/types";

interface RawFolder {
  path: string;
  subfolders: SubFolder[];
  trackUris: string[];
}

const folders = libraryData.folders as Record<string, RawFolder>;
const tracks = libraryData.tracks as Record<string, Track>;

function resolveTrackCount(path: string): number {
  const entry = folders[path];
  if (!entry) return 0;
  let count = entry.trackUris.length;
  for (const sub of entry.subfolders) {
    count += resolveTrackCount(sub.path);
  }
  return count;
}

function withResolvedCounts(entry: RawFolder): FolderContents {
  return {
    path: entry.path,
    subfolders: entry.subfolders.map((sub) => ({
      ...sub,
      trackCount: sub.trackCount > 0 ? sub.trackCount : resolveTrackCount(sub.path),
    })),
    tracks: entry.trackUris.map((uri) => tracks[uri]).filter(Boolean),
    loadedAt: Date.now(),
  };
}

export function getStorages(): MusicStorage[] {
  return storagesData.storages as MusicStorage[];
}

export function getRootPath(): string {
  return libraryData.rootPath;
}

export function getFolderContents(path: string): FolderContents | null {
  const entry = folders[path];
  if (!entry) return null;
  return withResolvedCounts(entry);
}

export function getTrack(uri: string): Track | null {
  return tracks[uri] ?? null;
}

export function getAllKnownFolderPaths(): string[] {
  return Object.keys(folders);
}
