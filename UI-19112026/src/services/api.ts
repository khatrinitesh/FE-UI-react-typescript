const base = (import.meta.env.VITE_API_BASE_URL || "https://jsonplaceholder.typicode.com").replace(/\/$/, "");
export class ApiError extends Error {
  public status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}
export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${base}${path.startsWith("/") ? path : `/${path}`}`, { ...options, headers: { Accept: "application/json", ...(options.body ? { "Content-Type": "application/json" } : {}), ...options.headers } });
  if (!res.ok) throw new ApiError(res.status, `API request failed (${res.status})`);
  return res.json() as Promise<T>;
}
