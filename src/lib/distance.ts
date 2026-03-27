export function distanceMiles(
  a: { lat: number; lon: number },
  b: { lat: number; lon: number }
) {
  // Haversine formula for great-circle distance.
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 3958.8; // Earth radius in miles

  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);

  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;

  // Guard against tiny floating-point overflow/underflow outside [0, 1].
  const hClamped = Math.min(1, Math.max(0, h));
  return 2 * R * Math.asin(Math.sqrt(hClamped));
}

