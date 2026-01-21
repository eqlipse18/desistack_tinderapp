import { useEffect, useState } from "react";

export function useActiveTab(key: string, defaultValue: string) {
  const [Tab, setTab] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(key);
      return saved ?? defaultValue;
    }
    return defaultValue;
  });
  useEffect(() => {
    localStorage.setItem(key, Tab);
  }, [Tab, key]);
  return [Tab, setTab] as const;
}
