import { isoDate, parseDay, todayStamp } from "@/lib/dates";
import { MAX_REQUIRED, MAX_SESSION } from "@/lib/course-pct";
import type { CourseFilters } from "@/lib/types";

function whole(value: string) {
  return /^\d+$/.test(value);
}

export function cleanEmail(value: FormDataEntryValue | null) {
  return String(value || "").trim().toLowerCase();
}

export function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

export function cleanText(value: FormDataEntryValue | null, max: number) {
  return String(value || "").trim().replace(/\s+/g, " ").slice(0, max);
}

export function cleanBody(value: FormDataEntryValue | null, max: number) {
  return String(value || "").trim().slice(0, max);
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "note";
}

export function safeNext(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return "/desk";
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/desk";
  return value;
}

export type CourseInput = {
  title: string;
  requiredMinutes: number;
  place: string;
  sponsor: string;
  openedOn: Date;
};

export function parseCourse(formData: FormData): { ok: true; data: CourseInput } | { ok: false; error: string } {
  const openedOn = parseDay(String(formData.get("openedOn") || ""));
  const title = cleanText(formData.get("title"), 120);
  const place = cleanText(formData.get("place"), 80);
  const sponsor = cleanText(formData.get("sponsor"), 80);
  const requiredRaw = String(formData.get("requiredMinutes") || "").trim();

  if (!openedOn) return { ok: false, error: "Enter the day the course opened as a calendar date." };
  if (isoDate(openedOn) > isoDate(todayStamp())) {
    return { ok: false, error: "The open day cannot be in the future." };
  }
  if (title.length < 2) return { ok: false, error: "Name the course in a short title." };
  if (!whole(requiredRaw)) {
    return { ok: false, error: `Required minutes must be a whole number from 1 to ${MAX_REQUIRED}.` };
  }
  const requiredMinutes = Number(requiredRaw);
  if (requiredMinutes < 1 || requiredMinutes > MAX_REQUIRED) {
    return { ok: false, error: `Required minutes must be a whole number from 1 to ${MAX_REQUIRED}.` };
  }
  return { ok: true, data: { title, requiredMinutes, place, sponsor, openedOn } };
}

export type SessionInput = {
  minutes: number;
  satOn: Date;
  note: string;
};

export function parseSession(formData: FormData): { ok: true; data: SessionInput } | { ok: false; error: string } {
  const satOn = parseDay(String(formData.get("satOn") || ""));
  const note = cleanText(formData.get("note"), 180);
  const minutesRaw = String(formData.get("minutes") || "").trim();
  if (!satOn) return { ok: false, error: "Enter the day the session was sat." };
  if (isoDate(satOn) > isoDate(todayStamp())) {
    return { ok: false, error: "A session day cannot be in the future." };
  }
  if (!whole(minutesRaw)) {
    return { ok: false, error: `Session minutes must be a whole number from 1 to ${MAX_SESSION}.` };
  }
  const minutes = Number(minutesRaw);
  if (minutes < 1 || minutes > MAX_SESSION) {
    return { ok: false, error: `Session minutes must be a whole number from 1 to ${MAX_SESSION}.` };
  }
  return { ok: true, data: { minutes, satOn, note } };
}

export function readFilters(params: Record<string, string | string[] | undefined>): CourseFilters {
  const pick = (key: string) => {
    const value = params[key];
    if (Array.isArray(value)) return value[0] ?? "";
    return value ?? "";
  };
  const band = pick("band");
  return {
    q: pick("q").slice(0, 80),
    from: pick("from"),
    to: pick("to"),
    place: pick("place").slice(0, 80),
    band: band === "short" || band === "met" || band === "over" || band === "open" ? band : "",
  };
}
