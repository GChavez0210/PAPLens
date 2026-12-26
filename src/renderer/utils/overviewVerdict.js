import { AHI_MODERATE, LEAK_HIGH, USAGE_COMPLIANCE_HOURS } from "../constants";

/**
 * Overview status pill. Range-wide problems win; last night's leak only
 * softens a verdict that would otherwise read "On track", so the pill never
 * contradicts the "Elevated mask leak" warning in Last Night Detail.
 */
export function overviewVerdict({ avgAhi, avgUsage, nights, controlledNights, hasLeakNote, lastNightLeak95 }) {
  if (avgAhi != null && avgAhi > AHI_MODERATE) {
    return { tone: "bad", label: "High residual AHI" };
  }
  if (
    (nights > 0 && controlledNights / nights < 0.7) ||
    hasLeakNote ||
    (avgUsage != null && avgUsage < USAGE_COMPLIANCE_HOURS)
  ) {
    return { tone: "warn", label: "Needs attention" };
  }
  if (lastNightLeak95 != null && lastNightLeak95 >= LEAK_HIGH) {
    return { tone: "warn", label: "Mostly on track, check mask fit" };
  }
  return { tone: "good", label: "On track" };
}
