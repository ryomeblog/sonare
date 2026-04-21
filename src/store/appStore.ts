import { create } from "zustand";

export type PermissionStatus = "unknown" | "granted" | "denied";

interface AppState {
  onboardingCompleted: boolean;
  permissionStatus: PermissionStatus;
  selectedStorageId: string | null;
  language: "ja" | "en";
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  setPermission: (status: PermissionStatus) => void;
  setStorage: (id: string) => void;
  setLanguage: (lang: "ja" | "en") => void;
}

export const useAppStore = create<AppState>((set) => ({
  onboardingCompleted: false,
  permissionStatus: "unknown",
  selectedStorageId: null,
  language: "ja",
  completeOnboarding: () => set({ onboardingCompleted: true }),
  resetOnboarding: () => set({ onboardingCompleted: false, permissionStatus: "unknown" }),
  setPermission: (status) => set({ permissionStatus: status }),
  setStorage: (id) => set({ selectedStorageId: id }),
  setLanguage: (lang) => set({ language: lang }),
}));
