import type { Metadata } from "next";
import { CourseIndex } from "@/components/course-index";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Still short" };

export default async function ShortPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  return (
    <CourseIndex
      user={user}
      base="/courses"
      filterAction="/short"
      lockBand="short"
      heading="Still short"
      lede="Filed sentences whose percent is under 100. Safety briefing, at 75, belongs here."
      query={await searchParams}
    />
  );
}
