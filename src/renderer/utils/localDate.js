/**
 * Parse "YYYY-MM-DD" as a local calendar date. `new Date("YYYY-MM-DD")` is UTC
 * midnight, which reads as the previous day anywhere west of Greenwich.
 */
export function parseLocalDate(value) {
  const [year, month, day] = String(value).split("T")[0].split("-").map(Number);
  return new Date(year, month - 1, day);
}
