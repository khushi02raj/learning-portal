import { Check, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionCard from "@/components/ui/SectionCard";
import { LESSON_TYPES } from "@/constants/lessons";

function LessonContent({ lesson }) {
  if (lesson.type === LESSON_TYPES.VIDEO) {
    return (
      <video
        key={lesson._id}
        controls
        src={lesson.url}
        aria-label={lesson.title}
        className="aspect-video w-full rounded-lg bg-black"
      />
    );
  }

  if (lesson.type === LESSON_TYPES.PDF) {
    return (
      <Button variant="outline" asChild>
        <a href={lesson.url} target="_blank" rel="noreferrer">
          <ExternalLink />
          Open PDF
        </a>
      </Button>
    );
  }

  return (
    <p className="max-w-prose leading-relaxed whitespace-pre-wrap">
      {lesson.content}
    </p>
  );
}

function LessonViewer({
  lesson,
  isCompleted,
  isSaving,
  onComplete,
  onPrevious,
  onNext,
}) {
  return (
    <SectionCard title={lesson.title}>
      <div className="space-y-6">
        <LessonContent lesson={lesson} />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
          <Button variant="outline" disabled={!onPrevious} onClick={onPrevious}>
            <ChevronLeft />
            Previous
          </Button>
          <Button
            variant={isCompleted ? "secondary" : "default"}
            disabled={isCompleted || isSaving}
            onClick={onComplete}
          >
            <Check />
            {isCompleted ? "Completed" : "Mark as complete"}
          </Button>
          <Button variant="outline" disabled={!onNext} onClick={onNext}>
            Next
            <ChevronRight />
          </Button>
        </div>
      </div>
    </SectionCard>
  );
}

export default LessonViewer;
