export function getApiBaseUrl(): string | null {
  const url = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  return url ? url.replace(/\/$/, "") : null;
}

export async function apiRequest<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    throw new Error(
      "API base URL (NEXT_PUBLIC_API_BASE_URL) is not configured."
    );
  }

  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(text || `Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}
