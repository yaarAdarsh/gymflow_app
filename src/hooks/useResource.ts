"use client";
import { useState, useEffect, useCallback } from "react";
import { api } from "@/lib/api";
export function useResource<T>(path: string) {
  const [data, setData] = useState<T>(),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true);
  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setData(await api(path));
    } catch (e) {
      setError((e as Error).message);
      throw e;
    } finally {
      setLoading(false);
    }
  }, [path]);
  useEffect(() => {
    reload().catch(() => {});
  }, [reload]);
  return { data, error, loading, reload };
}
