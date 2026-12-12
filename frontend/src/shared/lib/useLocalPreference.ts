import { useEffect, useState } from "react";

export function useLocalPreference(key: string, fallback: boolean) {
  const [value, setValue] = useState(fallback);

  useEffect(() => {
    const stored = window.localStorage.getItem(key);
    if (stored !== null) setValue(stored === "true");
  }, [key]);

  function update(next: boolean) {
    setValue(next);
    window.localStorage.setItem(key, String(next));
  }

  return [value, update] as const;
}
