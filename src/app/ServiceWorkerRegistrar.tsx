"use client";

import { useEffect } from "react";

export default function ServiceWorkerRegistrar() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;

    // Avoid double-registering in dev / hot reload.
    if ((window as any).__well_sw_registered) return;
    (window as any).__well_sw_registered = true;

    navigator.serviceWorker
      .register("/sw.js")
      .catch(() => {
        // Silently ignore SW failures (e.g., unsupported browser).
      });
  }, []);

  return null;
}

