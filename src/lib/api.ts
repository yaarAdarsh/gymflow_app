const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
export async function api(path: string, method = "GET", body?: unknown) {
  const r = await fetch(base + path, {
    method,
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await r.json();
  if (!r.ok) throw Error(data.error || "Request failed");
  return data;
}
