"use client";

import { useEffect, useState } from "react";
import { distanceMiles } from "./distance";

const CITY_NAME_PLACEHOLDER = "Lumen City";
const STALE_TIME_MS = 5 * 60 * 1000;

export type PlantedWell = { lat: number; lon: number };

export function useLocalWell(
  enabled: boolean,
  plantedWell: PlantedWell
) {
  const [localWellActive, setLocalWellActive] = useState(false);
  const [cityName, setCityName] = useState<string>(CITY_NAME_PLACEHOLDER);

  useEffect(() => {
    if (!enabled) {
      setLocalWellActive(false);
      return;
    }

    if (!("geolocation" in navigator)) {
      setLocalWellActive(false);
      return;
    }

    let cancelled = false;

    const check = () => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (cancelled) return;
          const userLoc = {
            lat: pos.coords.latitude,
            lon: pos.coords.longitude
          };

          const dist = distanceMiles(userLoc, plantedWell);
          setCityName(CITY_NAME_PLACEHOLDER);
          setLocalWellActive(dist <= 5);
        },
        () => {
          if (cancelled) return;
          setLocalWellActive(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 8000,
          // Battery-friendly: accept cached location up to 5 minutes old.
          maximumAge: STALE_TIME_MS
        }
      );
    };

    // Immediate check on entry, then at most every 5 minutes while active.
    check();
    const interval = window.setInterval(check, STALE_TIME_MS);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [enabled, plantedWell.lat, plantedWell.lon]);

  return { localWellActive, cityName };
}

