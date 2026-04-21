import type { Track } from "./track";

export interface SubFolder {
  path: string;
  name: string;
  trackCount: number;
  hasSubfolders: boolean;
}

export interface FolderContents {
  path: string;
  subfolders: SubFolder[];
  tracks: Track[];
  loadedAt: number;
}
