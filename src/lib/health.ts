export type BackendStatus = "ok" | "error";

// fetch is a parameter so this can be tested without a running backend.
export async function checkBackend(
  fetcher: typeof fetch = fetch,
): Promise<BackendStatus> {
  try {
    const response = await fetcher("/api/health");
    if (!response.ok) return "error";
    const body = await response.json();
    return body.status === "ok" ? "ok" : "error";
  } catch {
    return "error";
  }
}
