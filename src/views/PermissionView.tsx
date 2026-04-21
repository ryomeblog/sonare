import { useNavigate } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { Button } from "@/components/ui/Button";
import { CheckCircleIcon, LockIcon } from "@/components/ui/icons";
import { useAppStore } from "@/store/appStore";
import { getStorages } from "@/services/mockFolderService";

export function PermissionView() {
  const navigate = useNavigate();
  const { setPermission, completeOnboarding } = useAppStore(
    useShallow((s) => ({
      setPermission: s.setPermission,
      completeOnboarding: s.completeOnboarding,
    })),
  );

  const handleGrant = () => {
    setPermission("granted");
    completeOnboarding();
    const storages = getStorages();
    if (storages.length > 1) {
      navigate("/storage", { replace: true });
    } else {
      navigate(`/browse${storages[0]?.path ?? ""}`, { replace: true });
    }
  };

  const handleSkip = () => {
    setPermission("denied");
    completeOnboarding();
    navigate("/browse", { replace: true });
  };

  return (
    <div className="flex h-full flex-col bg-bg pt-safe pb-safe">
      <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-accent/40 bg-bg-elev text-3xl text-accent">
          <LockIcon />
        </div>
        <h1 className="mt-8 font-display text-2xl italic text-fg">音楽ファイルへのアクセス</h1>
        <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
          端末内の音楽ファイルを再生するため
          <br />
          ストレージへのアクセス許可が必要です
        </p>

        <div className="mt-10 w-full rounded-xl border border-line bg-bg-card p-4 text-left">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-xl text-accent">
              <CheckCircleIcon />
            </span>
            <div>
              <div className="text-[13px] text-fg">プライバシーは守られます</div>
              <div className="mt-1 text-[12px] leading-relaxed text-fg-muted">
                ファイルは端末外に送信されません。読み取り専用でアクセスします。
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="shrink-0 space-y-4 px-6 pb-8">
        <Button fullWidth size="lg" onClick={handleGrant}>
          許可する
        </Button>
        <button
          type="button"
          onClick={handleSkip}
          className="block w-full py-2 text-center text-[13px] text-fg-muted hover:text-fg"
        >
          あとで
        </button>
      </div>
    </div>
  );
}
