import { revalidatePath } from "next/cache";

export function revalidateCourseViews() {
  const paths = [
    "/desk",
    "/courses",
    "/sessions",
    "/short",
    "/met",
    "/over",
    "/week",
    "/calendar",
    "/board",
    "/admin",
    "/admin/courses",
    "/admin/filings",
    "/admin/charts",
    "/admin/jobs",
  ];
  for (const path of paths) revalidatePath(path);
}
