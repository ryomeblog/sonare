import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAppStore } from "@/store/appStore";
import { getRootPath } from "@/services/mockFolderService";

export function SplashView() {
  const navigate = useNavigate();
  const onboardingCompleted = useAppStore((s) => s.onboardingCompleted);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (onboardingCompleted) {
        navigate(`/browse${getRootPath()}`, { replace: true });
      } else {
        navigate("/welcome", { replace: true });
      }
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [navigate, onboardingCompleted]);

  return (
    <div
      role="status"
      aria-label="Sonare 読み込み中"
      className="flex h-full flex-col items-center justify-center bg-bg"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-accent/40 bg-bg-elev">
        <span className="font-display text-4xl italic text-accent">S</span>
      </div>
      <h1 className="mt-6 font-display text-3xl italic text-fg">Sonare</h1>
      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.3em] text-fg-muted">
        Local Music Player
      </p>
      <div className="absolute bottom-16 flex gap-2">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-accent"
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>
    </div>
  );
}
