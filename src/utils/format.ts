export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function formatTrackNumber(index: number): string {
  return (index + 1).toString().padStart(2, "0");
}

export function formatRelativePath(path: string, rootPath: string): string {
  if (path === rootPath) return "";
  if (path.startsWith(rootPath + "/")) return path.slice(rootPath.length + 1);
  return path;
}

export function segmentsFromRelativePath(relativePath: string): string[] {
  if (!relativePath) return [];
  return relativePath.split("/").filter(Boolean);
}
