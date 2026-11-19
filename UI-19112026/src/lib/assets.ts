const root = (import.meta.env.VITE_ASSETS_BASE_URL || "/assets").replace(/\/$/, "");
export function asset(path: string) {
  return `${root}/${path.replace(/^\//, "")}`;
}
