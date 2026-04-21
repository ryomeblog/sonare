export type RepeatMode = "off" | "all" | "one";

export interface PlayerState {
  isPlaying: boolean;
  currentTrackUri: string | null;
  position: number;
  duration: number;
  shuffle: boolean;
  repeat: RepeatMode;
}
