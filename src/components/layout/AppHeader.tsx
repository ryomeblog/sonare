import type { ReactNode } from "react";
import { BackIcon } from "@/components/ui/icons";
import { IconButton } from "@/components/ui/IconButton";
import { cn } from "@/utils/cn";

interface AppHeaderProps {
  title?: ReactNode;
  showBackButton?: boolean;
  onBack?: () => void;
  actions?: ReactNode;
  className?: string;
  children?: ReactNode;
}

export function AppHeader({
  title,
  showBackButton,
  onBack,
  actions,
  className,
  children,
}: AppHeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-10 flex h-14 items-center gap-1 border-b border-line bg-bg-elev/95 px-2 pt-safe backdrop-blur",
        className,
      )}
    >
      {showBackButton && (
        <IconButton icon={<BackIcon />} ariaLabel="戻る" size="sm" onClick={onBack} />
      )}
      <div className="min-w-0 flex-1 px-2">
        {children ?? (title && <h1 className="truncate text-base font-medium">{title}</h1>)}
      </div>
      {actions && <div className="flex items-center gap-1">{actions}</div>}
    </header>
  );
}
