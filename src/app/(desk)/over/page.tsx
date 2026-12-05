import type { Metadata } from "next";
import { CourseIndex } from "@/components/course-index";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Past the minute" };

export default async function OverPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  return (
    <CourseIndex
      user={user}
      base="/courses"
      filterAction="/over"
      lockBand="over"
      heading="Past the minute"
      lede="The raw sum is greater than the required minutes. The sentence, once filed, still caps the percent at 100."
      query={await searchParams}
    />
  );
}
