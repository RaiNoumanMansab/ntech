"use client";

import { useEffect, useState } from "react";

type CacheEntry = {
  promise: Promise<unknown>;
  expiresAt: number;
};

const requestCache = new Map<string, CacheEntry>();

function fetchOnce<T>(path: string): Promise<T | null> {
  const now = Date.now();
  const cached = requestCache.get(path);
  if (cached && cached.expiresAt > now) {
    return cached.promise as Promise<T | null>;
  }

  const promise = fetch(path, { cache: "no-store" })
    .then(async (response) => {
      if (!response.ok) {
        requestCache.delete(path);
        return null;
      }
      return await response.json() as T;
    })
    .catch(() => {
      requestCache.delete(path);
      return null;
    });

  requestCache.set(path, { promise, expiresAt: now + 3000 });
  return promise;
}

export function useApiData<T>(path: string): T | null | undefined {
  const [data, setData] = useState<T | null | undefined>(undefined);

  useEffect(() => {
    let active = true;
    fetchOnce<T>(path).then((payload) => {
      if (active) setData(payload);
    });
    return () => { active = false; };
  }, [path]);

  return data;
}
