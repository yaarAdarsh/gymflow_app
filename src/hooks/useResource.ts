// "use client";
// import { useState, useEffect, useCallback } from "react";
// import { api } from "@/lib/api";
// export function useResource<T>(path: string) {
//   const [data, setData] = useState<T>(),
//     [error, setError] = useState(""),
//     [loading, setLoading] = useState(true);
//   const reload = useCallback(async () => {
//     setLoading(true);
//     setError("");
//     try {
//       setData(await api(path));
//     } catch (e) {
//       setError((e as Error).message);
//       throw e;
//     } finally {
//       setLoading(false);
//     }
//   }, [path]);
//   useEffect(() => {
//     reload().catch(() => {});
//   }, [reload]);
//   return { data, error, loading, reload };
// }

"use client";

import { useState, useEffect, useCallback } from "react";
import { api, ApiError } from "@/lib/api";

export function useResource<T>(path: string) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState("");
  const [errorStatus, setErrorStatus] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    setErrorStatus(null);

    try {
      const result = await api(path);
      setData(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");

      setErrorStatus(e instanceof ApiError ? e.status : null);

      throw e;
    } finally {
      setLoading(false);
    }
  }, [path]);

  useEffect(() => {
    reload().catch(() => {});
  }, [reload]);

  return {
    data,
    error,
    errorStatus,
    loading,
    reload,
  };
}
