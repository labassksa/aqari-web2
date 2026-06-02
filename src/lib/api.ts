const BASE_URL = "https://api.aqora.sa/api/v1";

async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const json = await res.json();
  if (!json.success) throw new Error("API returned success: false");
  return json.data as T;
}

export async function searchListings(params: Record<string, string | number | undefined>) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== "") query.set(k, String(v));
  });
  return apiFetch<{
    listings: import("@/types/listing").Listing[];
    total: number;
    page: number;
    totalPages: number;
  }>(`/search?${query}`);
}

export async function getListing(id: string) {
  return apiFetch<import("@/types/listing").Listing>(`/listings/${id}`);
}
