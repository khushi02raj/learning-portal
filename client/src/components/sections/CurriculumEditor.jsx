import { Layers, Plus } from "lucide-react";
import EmptyState from "@/components/common/EmptyState";
import LessonTypeIcon from "@/components/lessons/LessonTypeIcon";
import RowActions from "@/components/sections/RowActions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Expects sections in display order, each with its own ordered lessons array.
function CurriculumEditor({
  sections,
  onAddSection,
  onMoveSection,
  onEditSection,
  onDeleteSection,
  onAddLesson,
  onMoveLesson,
  onEditLesson,
  onDeleteLesson,
}) {
  const addSectionButton = (
    <Button variant="outline" onClick={onAddSection}>
      <Plus />
      Add section
    </Button>
  );

  if (sections.length === 0) {
    return (
      <EmptyState
        icon={Layers}
        title="No sections yet"
        description="Add a section, then fill it with lessons."
        action={addSectionButton}
      />
    );
  }

  return (
    <div className="space-y-4">
      {sections.map((section, sectionIndex) => (
        <Card key={section._id}>
          <CardHeader>
            <CardTitle>
              {sectionIndex + 1}. {section.title}
            </CardTitle>
            {section.description && (
              <CardDescription>{section.description}</CardDescription>
            )}
            <CardAction>
              <RowActions
                name={section.title}
                isFirst={sectionIndex === 0}
                isLast={sectionIndex === sections.length - 1}
                deleteDescription="Its lessons will no longer be available to students."
                onMove={(direction) => onMoveSection(section, direction)}
                onEdit={() => onEditSection(section)}
                onDelete={() => onDeleteSection(section)}
              />
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-3">
            {section.lessons.length > 0 && (
              <ul className="divide-y rounded-lg border">
                {section.lessons.map((lesson, lessonIndex) => (
                  <li
                    key={lesson._id}
                    className="flex items-center gap-3 py-1.5 pr-1.5 pl-3"
                  >
                    <LessonTypeIcon type={lesson.type} />
                    <span className="min-w-0 flex-1 truncate text-sm">
                      {lesson.title}
                    </span>
                    <RowActions
                      name={lesson.title}
                      isFirst={lessonIndex === 0}
                      isLast={lessonIndex === section.lessons.length - 1}
                      deleteDescription="This lesson will no longer be available to students."
                      onMove={(direction) => onMoveLesson(lesson, direction)}
                      onEdit={() => onEditLesson(lesson)}
                      onDelete={() => onDeleteLesson(lesson)}
                    />
                  </li>
                ))}
              </ul>
            )}
            <Button
              variant="ghost"
              size="sm"
              aria-label={`Add lesson to ${section.title}`}
              onClick={() => onAddLesson(section)}
            >
              <Plus />
              Add lesson
            </Button>
          </CardContent>
        </Card>
      ))}
      {addSectionButton}
    </div>
  );
}

export default CurriculumEditor;
