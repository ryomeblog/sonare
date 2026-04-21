import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

type Size = "sm" | "md" | "lg";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  ariaLabel: string;
  size?: Size;
  active?: boolean;
}

const sizeClass: Record<Size, string> = {
  sm: "h-10 w-10 text-lg",
  md: "h-12 w-12 text-xl",
  lg: "h-14 w-14 text-2xl",
};

export function IconButton({
  icon,
  ariaLabel,
  size = "md",
  active,
  className,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center justify-center rounded-full transition-colors",
        "text-fg hover:bg-bg-elev active:bg-bg-card",
        "disabled:opacity-40 disabled:cursor-not-allowed",
        active && "text-accent",
        sizeClass[size],
        className,
      )}
      {...rest}
    >
      {icon}
    </button>
  );
}
