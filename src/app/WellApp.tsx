"use client";

import { useMemo, useState } from "react";
import WellBackground from "@/components/Well/WellBackground";
import WellOrb from "@/components/Well/WellOrb";
import EnterSilenceButton from "@/components/Well/EnterSilenceButton";
import PresenceCounter from "@/components/Well/PresenceCounter";
import LocalWellBadge from "@/components/Well/LocalWellBadge";
import SoulsDots from "@/components/Well/SoulsDots";
import { useLocalWell } from "@/lib/useLocalWell";
import { useWellPresence } from "@/lib/useWellPresence";

const PLANTED_WELL = {
  // Placeholder coordinates (replace later with a real "Planted Well").
  lat: 40.7128,
  lon: -74.006
};

export default function WellApp() {
  const [entered, setEntered] = useState(false);
  const [shimmerKey, setShimmerKey] = useState(0);

  const deviceId = useMemo(() => {
    // Used as a presence key. Not a user id; just a stable-ish session id.
    try {
      if (crypto?.randomUUID) return crypto.randomUUID();
    } catch {
      // ignore
    }
    return `well-${Math.random().toString(16).slice(2)}`;
  }, []);

  const { soulsCount, presenceActive } = useWellPresence(entered, deviceId);
  const { localWellActive, cityName } = useLocalWell(entered, PLANTED_WELL);

  const handleEnter = () => {
    if (entered) return;
    setEntered(true);
  };

  return (
    <div className="relative h-[100dvh] overflow-hidden">
      <WellBackground isActive={entered} shimmerKey={shimmerKey} />

      <div className="relative h-full px-4 pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)]">
        <div className="flex h-full flex-col items-center justify-between">
          {/* Header */}
          <div className="w-full pt-6">
            <h1
              className="font-serif text-center text-[40px] leading-[1.05] font-bold tracking-tight text-slate-50"
            >
              The Well
            </h1>

            <PresenceCounter show={entered} soulsCount={soulsCount} />
          </div>

          {/* Well Orb */}
          <div className="relative flex flex-1 w-full items-center justify-center">
            <div className="relative w-full flex items-center justify-center">
              <div className="absolute inset-0 pointer-events-none">
                <SoulsDots
                  enabled={entered && presenceActive}
                  seed={deviceId}
                  count={soulsCount}
                />
              </div>
              <WellOrb onTap={() => setShimmerKey((k) => k + 1)} />
            </div>
          </div>

          {/* Footer */}
          <div className="w-full pb-10 pt-2">
            <div className="flex flex-col items-center gap-3">
              <LocalWellBadge active={localWellActive} cityName={cityName} />
              <EnterSilenceButton entered={entered} onClick={handleEnter} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

