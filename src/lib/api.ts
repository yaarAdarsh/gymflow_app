// const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
// export async function api(path: string, method = "GET", body?: unknown) {
//   const r = await fetch(base + path, {
//     method,
//     credentials: "include",
//     headers: { "Content-Type": "application/json" },
//     ...(body ? { body: JSON.stringify(body) } : {}),
//   });
//   const data = await r.json();
//   if (!r.ok) throw Error(data.error || "Request failed");
//   return data;
// }

const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export class ApiError extends Error {
  public status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function api(path: string, method = "GET", body?: unknown) {
  const r = await fetch(base + path, {
    method,
    credentials: "include",
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });

  const contentType = r.headers.get("content-type");

  if (!contentType?.includes("application/json")) {
    throw new ApiError(`Unexpected server response (${r.status})`, r.status);
  }

  const data = await r.json();

  if (!r.ok) {
    throw new ApiError(data.error || "Request failed", r.status);
  }

  return data;
}
