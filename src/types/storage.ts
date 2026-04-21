export type StorageKind = "internal" | "sdcard";

export interface MusicStorage {
  id: string;
  name: string;
  path: string;
  kind: StorageKind;
  trackCount: number;
}
