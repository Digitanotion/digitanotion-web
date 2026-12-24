import StructuredData from "@/components/StructuredData";
import data from "@/modules/academy/web-frontend-engineering/data.json";
import { buildCourseMetadata } from "@/modules/academy/shared/build-metadata";
import { buildCourseStructuredData } from "@/modules/academy/shared/build-structured-data";
import CoursePage from "@/modules/academy/shared/course-page";

const url = "https://www.digitanotion.com.ng/academy/web-frontend-engineering";

export const metadata = buildCourseMetadata(data, url);

export default function Page() {
  return (
    <>
      <StructuredData data={buildCourseStructuredData(data, url)} />
      <CoursePage data={data} />
    </>
  );
}
