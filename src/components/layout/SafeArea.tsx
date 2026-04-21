import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface SafeAreaProps {
  top?: boolean;
  bottom?: boolean;
  className?: string;
  children: ReactNode;
}

export function SafeArea({ top, bottom, className, children }: SafeAreaProps) {
  return <div className={cn(top && "pt-safe", bottom && "pb-safe", className)}>{children}</div>;
}
