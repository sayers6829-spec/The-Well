"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@supabase/supabase-js";

export function useWellPresence(enabled: boolean, deviceId: string) {
  const [soulsCount, setSoulsCount] = useState<number>(342);
  const [presenceActive, setPresenceActive] = useState(false);

  const supabaseConfig = useMemo(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    return { url, anon };
  }, []);

  useEffect(() => {
    if (!enabled) {
      setPresenceActive(false);
      return;
    }

    const url = supabaseConfig.url;
    const anon = supabaseConfig.anon;

    // If env vars aren't configured yet, fall back to a friendly placeholder.
    if (!url || !anon) {
      setPresenceActive(true);
      setSoulsCount((n) => (n === 0 ? 342 : n));
      return;
    }

    const supabase = createClient(url, anon);
    // Placeholder channel + presence tracking call.
    const channel = supabase.channel("the-well", {
      config: { presence: { key: deviceId } }
    }) as any;

    let unsubscribed = false;

    channel
      .on("presence", { event: "sync" }, () => {
        const state = channel.presenceState?.() ?? {};
        const count = Object.keys(state).length;
        if (!unsubscribed) {
          setSoulsCount(count || 342);
          setPresenceActive(true);
        }
      })
      .subscribe((status: string) => {
        // Track after subscription so we actually show up as "present".
        if (status === "SUBSCRIBED") {
          try {
            channel.track?.({
              id: deviceId,
              joined_at: new Date().toISOString()
            });
          } catch {
            // Keep the UI alive even if tracking fails.
          }
        }
      });

    return () => {
      unsubscribed = true;
      try {
        supabase.removeChannel(channel);
      } catch {
        // ignore
      }
    };
  }, [enabled, deviceId, supabaseConfig.anon, supabaseConfig.url]);

  return { soulsCount, presenceActive };
}

