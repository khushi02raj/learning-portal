import { CircleCheck } from "lucide-react";
import LessonTypeIcon from "@/components/lessons/LessonTypeIcon";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

function CourseOutline({
  modules,
  currentLessonId,
  completedLessonIds = [],
  onSelectLesson,
}) {
  return (
    <Accordion
      type="multiple"
      defaultValue={modules.map(({ _id }) => _id)}
      className="rounded-xl border bg-card px-4"
    >
      {modules.map((courseModule) => (
        <AccordionItem key={courseModule._id} value={courseModule._id}>
          <AccordionTrigger>{courseModule.title}</AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-1">
              {courseModule.lessons.map((lesson) => {
                const isCurrent = lesson._id === currentLessonId;

                return (
                  <li key={lesson._id}>
                    <button
                      type="button"
                      aria-current={isCurrent ? "true" : undefined}
                      onClick={() => onSelectLesson(lesson)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50",
                        isCurrent &&
                          "bg-primary/10 font-medium text-primary hover:bg-primary/10",
                      )}
                    >
                      <LessonTypeIcon type={lesson.type} />
                      <span className="min-w-0 flex-1">{lesson.title}</span>
                      {lesson.durationMinutes && (
                        <span className="text-muted-foreground tabular-nums">
                          {lesson.durationMinutes} min
                        </span>
                      )}
                      {completedLessonIds.includes(lesson._id) && (
                        <CircleCheck
                          className="size-4 shrink-0 text-primary"
                          aria-label="Completed"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export default CourseOutline;
