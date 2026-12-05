export function formatDay(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatDayTime(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatMonth(date: Date) {
  return new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}

export function one(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export function errorText(code: string | undefined) {
  if (!code) return "";
  const known: Record<string, string> = {
    confirm: "Tick the confirm box before removing that row.",
    self: "You cannot delete the account you are signed in with.",
    "last-admin": "Keep at least one active admin.",
    description: "Describe the role in at least a short sentence.",
    email: "Enter a valid support email.",
    person: "Choose an active account.",
    course: "Choose a course that is still on the ledger.",
    fields: "Check the fields and try again.",
    forbidden: "Staff cannot edit roles or delete accounts.",
  };
  return known[code] ?? "That action could not be completed.";
}

export function sentenceNote(rawMinutes: number, requiredMinutes: number, filing: string, rawPercent: number | null) {
  if (!filing) {
    return `Raw sum stored: ${rawMinutes}. COURSE_PCT has not filed a sentence yet.`;
  }
  if (rawPercent != null && rawPercent > 100) {
    return `Raw sum stored: ${rawMinutes}. Uncapped whole percent: ${rawPercent}. The sentence caps the percent at 100.`;
  }
  return `Raw sum stored: ${rawMinutes} of ${requiredMinutes} required.`;
}
