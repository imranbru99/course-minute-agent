import type { Metadata } from "next";
import { CourseIndex } from "@/components/course-index";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Minute met" };

export default async function MetPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  return (
    <CourseIndex
      user={user}
      base="/courses"
      filterAction="/met"
      lockBand="met"
      heading="Minute met"
      lede="The sentence says 100 percent. That includes courses whose raw sum landed exactly on the requirement."
      query={await searchParams}
    />
  );
}
