import { BookOpen } from "lucide-react";
import ProgressBar from "@/components/common/ProgressBar";
import { Badge } from "@/components/ui/badge";
import { formatPaise } from "@/utils/currency";

function CourseCard({ course, progress, action }) {
  const isEnrolled = progress !== undefined;

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border bg-card">
      {course.thumbnail?.url ? (
        <img
          src={course.thumbnail.url}
          alt=""
          loading="lazy"
          className="aspect-video w-full object-cover"
        />
      ) : (
        <div className="flex aspect-video items-center justify-center bg-primary/10 text-primary">
          <BookOpen className="size-10" aria-hidden="true" />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-4">
        {course.category && (
          <Badge variant="secondary">{course.category}</Badge>
        )}
        <div className="flex-1 space-y-1">
          <h3 className="font-semibold">{course.title}</h3>
          {course.description && (
            <p className="line-clamp-2 text-sm text-muted-foreground">
              {course.description}
            </p>
          )}
        </div>
        {isEnrolled && <ProgressBar value={progress} />}
        <div className="flex items-center justify-between gap-4">
          {!isEnrolled && (
            <span className="font-semibold tabular-nums">
              {formatPaise(course.pricing.amount)}
            </span>
          )}
          {action}
        </div>
      </div>
    </article>
  );
}

export default CourseCard;
