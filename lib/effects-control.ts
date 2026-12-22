// Effects control: thin, reversible, reader-first.
// Toggling here only mutates a data attribute on <html>; no layout change.
import { useEffect, useState } from "react";

type EffectsKind = "on" | "off";

export function useEffectsPref() {
  const [kind, setKind] = useState<EffectsKind>("on");

  useEffect(() => {
    const root = document.documentElement;
    if (!root) return;
    root.setAttribute("data-effects", kind);
  }, [kind]);

  return { kind, setKind };
}

