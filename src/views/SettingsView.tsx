import { useNavigate } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { AppHeader } from "@/components/layout/AppHeader";
import { ChevronRightIcon, CheckIcon, ExternalLinkIcon } from "@/components/ui/icons";
import { useAppStore } from "@/store/appStore";
import { getStorages } from "@/services/mockFolderService";

export function SettingsView() {
  const navigate = useNavigate();
  const { language, selectedStorageId, permissionStatus, setLanguage } = useAppStore(
    useShallow((s) => ({
      language: s.language,
      selectedStorageId: s.selectedStorageId,
      permissionStatus: s.permissionStatus,
      setLanguage: s.setLanguage,
    })),
  );

  const storages = getStorages();
  const storage = storages.find((s) => s.id === selectedStorageId) ?? storages[0];

  return (
    <div className="flex h-full flex-col bg-bg">
      <AppHeader title="設定" showBackButton onBack={() => navigate(-1)} />

      <div className="flex-1 overflow-y-auto">
        <Section label="APPEARANCE">
          <Row title="テーマ" value="ダーク" disabled />
          <Row
            title="言語"
            value={language === "ja" ? "日本語" : "English"}
            onClick={() => setLanguage(language === "ja" ? "en" : "ja")}
          />
        </Section>

        <Section label="LIBRARY">
          <Row
            title="ストレージ"
            value={storage?.path ?? "—"}
            mono
            onClick={() => navigate("/storage")}
          />
          <Row
            title="ストレージ権限"
            value={
              permissionStatus === "granted" ? (
                <span className="inline-flex items-center gap-1 text-accent">
                  <CheckIcon /> 許可済み
                </span>
              ) : (
                "未許可"
              )
            }
            onClick={() => navigate("/permission")}
          />
        </Section>

        <Section label="ABOUT">
          <Row title="バージョン" value="1.0.0" disabled />
          <Row
            title="プライバシーポリシー"
            value={<ExternalLinkIcon />}
            onClick={() => window.open("https://example.com/privacy", "_blank")}
          />
          <Row title="オープンソースライセンス" chevron onClick={() => alert("Licenses (v1.0)")} />
        </Section>
      </div>
    </div>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="pt-6">
      <h2 className="px-6 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-fg-dim">
        {label}
      </h2>
      <ul className="border-y border-line">{children}</ul>
    </section>
  );
}

interface RowProps {
  title: string;
  value?: React.ReactNode;
  mono?: boolean;
  chevron?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

function Row({ title, value, mono, chevron, disabled, onClick }: RowProps) {
  const clickable = !disabled && !!onClick;
  return (
    <li>
      <button
        type="button"
        disabled={!clickable}
        onClick={onClick}
        className={`flex h-14 w-full items-center gap-3 border-b border-line px-6 text-left transition-colors last:border-b-0 ${
          clickable ? "hover:bg-bg-elev active:bg-bg-card" : "cursor-default"
        }`}
      >
        <span className="flex-1 text-[14px] text-fg">{title}</span>
        {value !== undefined && (
          <span className={`text-[13px] text-fg-muted ${mono ? "font-mono text-[12px]" : ""}`}>
            {value}
          </span>
        )}
        {chevron && (
          <span className="text-fg-dim">
            <ChevronRightIcon />
          </span>
        )}
      </button>
    </li>
  );
}
