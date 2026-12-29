/**
 * CUBRID's readiness gate targets the 11.4 release series.
 * Require a numeric patch component so values such as 11.40.0 and malformed
 * server responses cannot be mistaken for a supported release.
 */
export function isSupportedServerVersion(version) {
  return typeof version === "string" && /^11\.4\.\d+(?:\.\d+)*$/.test(version);
}
