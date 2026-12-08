"use client";

import { useEffect, useState } from "react";
import PageLoader from "@/components/PageLoader";

const MIN_DISPLAY_MS = 350;
const MAX_DISPLAY_MS = 1800;

export default function InitialPageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    // Hero-form pages: the inline gate script (lib/formGate.js) decides when the loader goes
    // (window load + hero form iframe load, hard cap), so no timers of our own here.
    if (root.classList.contains("fmp-gate-ended")) {
      setVisible(false);
      return undefined;
    }
    if (root.classList.contains("fmp-gate")) {
      const hideGate = () => setVisible(false);
      window.addEventListener("fmp-gate-end", hideGate, { once: true });
      const safety = window.setTimeout(hideGate, 4000);
      return () => {
        window.removeEventListener("fmp-gate-end", hideGate);
        window.clearTimeout(safety);
      };
    }

    const startedAt = performance.now();
    let done = false;

    const hide = () => {
      if (done) return;
      done = true;
      setVisible(false);
    };

    const scheduleHide = () => {
      const elapsed = performance.now() - startedAt;
      const delay = Math.max(0, MIN_DISPLAY_MS - elapsed);
      window.setTimeout(hide, delay);
    };

    if (document.readyState !== "loading") {
      scheduleHide();
    } else {
      document.addEventListener("DOMContentLoaded", scheduleHide, { once: true });
    }

    const maxTimer = window.setTimeout(hide, MAX_DISPLAY_MS);

    return () => {
      document.removeEventListener("DOMContentLoaded", scheduleHide);
      window.clearTimeout(maxTimer);
    };
  }, []);

  if (!visible) return null;

  return <PageLoader initial />;
}
