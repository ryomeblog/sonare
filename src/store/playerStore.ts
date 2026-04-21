import { create } from "zustand";
import type { RepeatMode, Track } from "@/types";

interface PlayerState {
  queue: Track[];
  currentIndex: number;
  isPlaying: boolean;
  position: number;
  shuffle: boolean;
  repeat: RepeatMode;
  isFullPlayerOpen: boolean;
  sourcePath: string | null;
}

interface PlayerActions {
  playFromFolder: (tracks: Track[], index: number, sourcePath: string) => void;
  toggle: () => void;
  next: () => void;
  previous: () => void;
  seek: (position: number) => void;
  setShuffle: (value: boolean) => void;
  cycleRepeat: () => void;
  openFullPlayer: () => void;
  closeFullPlayer: () => void;
  reset: () => void;
}

const initialState: PlayerState = {
  queue: [],
  currentIndex: -1,
  isPlaying: false,
  position: 0,
  shuffle: false,
  repeat: "off",
  isFullPlayerOpen: false,
  sourcePath: null,
};

export const usePlayerStore = create<PlayerState & PlayerActions>((set, get) => ({
  ...initialState,

  playFromFolder: (tracks, index, sourcePath) =>
    set({
      queue: tracks,
      currentIndex: index,
      isPlaying: true,
      position: 0,
      sourcePath,
    }),

  toggle: () => set((s) => ({ isPlaying: s.queue.length > 0 ? !s.isPlaying : false })),

  next: () => {
    const { queue, currentIndex, repeat } = get();
    if (queue.length === 0) return;
    if (repeat === "one") {
      set({ position: 0, isPlaying: true });
      return;
    }
    const nextIndex = currentIndex + 1;
    if (nextIndex >= queue.length) {
      if (repeat === "all") {
        set({ currentIndex: 0, position: 0, isPlaying: true });
      } else {
        set({ isPlaying: false, position: 0 });
      }
      return;
    }
    set({ currentIndex: nextIndex, position: 0, isPlaying: true });
  },

  previous: () => {
    const { queue, currentIndex, position } = get();
    if (queue.length === 0) return;
    if (position > 3) {
      set({ position: 0 });
      return;
    }
    const prevIndex = currentIndex - 1;
    if (prevIndex < 0) {
      set({ position: 0 });
      return;
    }
    set({ currentIndex: prevIndex, position: 0, isPlaying: true });
  },

  seek: (position) => set({ position }),

  setShuffle: (value) => set({ shuffle: value }),

  cycleRepeat: () =>
    set((s) => ({
      repeat: s.repeat === "off" ? "all" : s.repeat === "all" ? "one" : "off",
    })),

  openFullPlayer: () => set({ isFullPlayerOpen: true }),
  closeFullPlayer: () => set({ isFullPlayerOpen: false }),

  reset: () => set(initialState),
}));

export function useCurrentTrack(): Track | null {
  return usePlayerStore((s) => (s.currentIndex >= 0 ? (s.queue[s.currentIndex] ?? null) : null));
}
