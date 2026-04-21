import { AnimatePresence } from "framer-motion";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { SplashView } from "@/views/SplashView";
import { WelcomeView } from "@/views/WelcomeView";
import { PermissionView } from "@/views/PermissionView";
import { StorageSelectView } from "@/views/StorageSelectView";
import { FolderView } from "@/views/FolderView";
import { SettingsView } from "@/views/SettingsView";
import { MiniPlayer } from "@/components/player/MiniPlayer";
import { FullPlayer } from "@/components/player/FullPlayer";
import { useCurrentTrack } from "@/store/playerStore";

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

function AppShell() {
  const location = useLocation();
  const currentTrack = useCurrentTrack();

  return (
    <div className="relative mx-auto flex h-full max-w-md flex-col overflow-hidden bg-bg text-fg shadow-2xl">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname.split("/")[1] || "root"}>
          <Route path="/" element={<SplashView />} />
          <Route path="/welcome" element={<WelcomeView />} />
          <Route path="/permission" element={<PermissionView />} />
          <Route path="/storage" element={<StorageSelectView />} />
          <Route path="/browse/*" element={<FolderView />} />
          <Route path="/settings" element={<SettingsView />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>

      {currentTrack && <MiniPlayer />}
      <FullPlayer />
    </div>
  );
}
