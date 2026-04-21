import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { CheckIcon, FolderIcon, LockIcon, MusicNoteIcon, PlayIcon } from "@/components/ui/icons";

const features = [
  { icon: <FolderIcon />, title: "フォルダそのまま", desc: "PCで整理した構造を尊重" },
  { icon: <MusicNoteIcon />, title: "完全オフライン", desc: "通信一切なし・広告なし" },
  { icon: <PlayIcon />, title: "バックグラウンド再生", desc: "ロック画面から操作可" },
  { icon: <LockIcon />, title: "データ収集なし", desc: "ファイルは外に出ません" },
];

export function WelcomeView() {
  const navigate = useNavigate();

  return (
    <div className="flex h-full flex-col bg-bg pt-safe pb-safe">
      <div className="flex-1 overflow-y-auto px-6 pt-12">
        <h1 className="font-display text-3xl italic text-fg">Sonare へようこそ</h1>
        <p className="mt-2 text-sm text-fg-muted">あなたのライブラリを、そのまま。</p>

        <ul className="mt-10 space-y-4">
          {features.map((f) => (
            <li
              key={f.title}
              className="flex items-start gap-4 rounded-xl border border-line bg-bg-card p-4"
            >
              <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-bg-elev text-xl text-accent">
                {f.icon}
              </span>
              <span className="flex-1">
                <span className="block text-[15px] text-fg">{f.title}</span>
                <span className="mt-1 block text-[13px] text-fg-muted">{f.desc}</span>
              </span>
              <span className="mt-1 text-accent">
                <CheckIcon />
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="shrink-0 px-6 pb-8 pt-6">
        <Button fullWidth size="lg" onClick={() => navigate("/permission")}>
          はじめる
        </Button>
        <div className="mt-6 flex justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-accent" : "bg-line"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
