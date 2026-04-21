import { formatRelativePath, segmentsFromRelativePath } from "@/utils/format";
import { cn } from "@/utils/cn";

interface BreadcrumbProps {
  path: string;
  rootPath: string;
  rootLabel?: string;
  onSegmentClick?: (path: string) => void;
}

export function Breadcrumb({
  path,
  rootPath,
  rootLabel = "Music",
  onSegmentClick,
}: BreadcrumbProps) {
  const relative = formatRelativePath(path, rootPath);
  const segments = segmentsFromRelativePath(relative);

  type Crumb = { label: string; path: string; clickable: boolean };
  const crumbs: Crumb[] = [{ label: rootLabel, path: rootPath, clickable: segments.length > 0 }];

  let acc = rootPath;
  segments.forEach((seg, idx) => {
    acc = `${acc}/${seg}`;
    crumbs.push({
      label: seg,
      path: acc,
      clickable: idx < segments.length - 1,
    });
  });

  let display = crumbs;
  let ellipsis = false;
  if (crumbs.length > 3) {
    display = crumbs.slice(-2);
    ellipsis = true;
  }

  return (
    <nav aria-label="breadcrumb" className="min-w-0 flex-1">
      <ol className="flex items-center gap-1 truncate text-sm">
        {ellipsis && (
          <>
            <li className="text-fg-dim">…</li>
            <li className="text-fg-dim">/</li>
          </>
        )}
        {display.map((crumb, idx) => (
          <li key={crumb.path} className="flex min-w-0 items-center gap-1">
            {idx > 0 && <span className="text-fg-dim">/</span>}
            {crumb.clickable ? (
              <button
                type="button"
                onClick={() => onSegmentClick?.(crumb.path)}
                className="truncate text-fg-muted hover:text-fg"
              >
                {crumb.label}
              </button>
            ) : (
              <span
                className={cn("truncate", idx === display.length - 1 ? "text-fg" : "text-fg-muted")}
              >
                {crumb.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
