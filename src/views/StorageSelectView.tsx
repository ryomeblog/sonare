import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { AppHeader } from "@/components/layout/AppHeader";
import { Button } from "@/components/ui/Button";
import { InternalStorageIcon, SdCardIcon } from "@/components/ui/icons";
import { getStorages } from "@/services/mockFolderService";
import { useAppStore } from "@/store/appStore";
import { cn } from "@/utils/cn";

export function StorageSelectView() {
  const navigate = useNavigate();
  const storages = useMemo(() => getStorages(), []);
  const { onboardingCompleted, selectedStorageId, setStorage } = useAppStore(
    useShallow((s) => ({
      onboardingCompleted: s.onboardingCompleted,
      selectedStorageId: s.selectedStorageId,
      setStorage: s.setStorage,
    })),
  );
  const [selected, setSelected] = useState(selectedStorageId ?? storages[0]?.id ?? "");

  const handleContinue = () => {
    const chosen = storages.find((s) => s.id === selected);
    if (!chosen) return;
    setStorage(chosen.id);
    navigate(`/browse${chosen.path}`, { replace: !onboardingCompleted });
  };

  return (
    <div className="flex h-full flex-col bg-bg">
      <AppHeader
        title="ストレージを選択"
        showBackButton={onboardingCompleted}
        onBack={() => navigate(-1)}
      />
      <div className="flex-1 overflow-y-auto px-6 pt-6">
        <p className="text-[13px] text-fg-muted">音楽フォルダが見つかった場所:</p>

        <ul className="mt-4 space-y-3">
          {storages.map((storage) => {
            const isSelected = storage.id === selected;
            const Icon = storage.kind === "sdcard" ? SdCardIcon : InternalStorageIcon;
            return (
              <li key={storage.id}>
                <button
                  type="button"
                  onClick={() => setSelected(storage.id)}
                  className={cn(
                    "flex w-full items-center gap-4 rounded-xl border bg-bg-card p-4 text-left transition-colors",
                    isSelected ? "border-accent bg-bg-elev" : "border-line hover:border-fg-dim",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl",
                      isSelected ? "bg-accent/10 text-accent" : "bg-bg-elev text-fg-muted",
                    )}
                  >
                    <Icon />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] text-fg">{storage.name}</span>
                    <span className="mt-0.5 block truncate font-mono text-[11px] text-fg-muted">
                      {storage.path}
                    </span>
                    <span className="mt-1 block font-mono text-[11px] text-fg-muted">
                      {storage.trackCount} tracks
                    </span>
                  </span>
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                      isSelected ? "border-accent" : "border-fg-dim",
                    )}
                    aria-hidden
                  >
                    {isSelected && <span className="h-2.5 w-2.5 rounded-full bg-accent" />}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 text-center text-[11px] text-fg-dim">
          ※ あとで設定画面から切り替えられます
        </p>
      </div>

      <div className="shrink-0 px-6 pb-8 pt-4 pb-safe">
        <Button fullWidth size="lg" onClick={handleContinue} disabled={!selected}>
          続行
        </Button>
      </div>
    </div>
  );
}
