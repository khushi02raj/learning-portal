import { Badge } from "@/components/ui/badge";
import { COURSE_STATUS } from "@/constants/courses";

function CourseStatusBadge({ status }) {
  return (
    <Badge
      variant={status === COURSE_STATUS.PUBLISHED ? "default" : "secondary"}
      className="capitalize"
    >
      {status}
    </Badge>
  );
}

export default CourseStatusBadge;
