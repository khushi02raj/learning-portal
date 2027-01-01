import { Layers, Plus } from "lucide-react";
import EmptyState from "@/components/common/EmptyState";
import LessonTypeIcon from "@/components/lessons/LessonTypeIcon";
import RowActions from "@/components/courseModules/RowActions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Expects modules in display order, each with its own ordered lessons array.
function CurriculumEditor({
  modules,
  onAddModule,
  onMoveModule,
  onEditModule,
  onDeleteModule,
  onAddLesson,
  onMoveLesson,
  onEditLesson,
  onDeleteLesson,
}) {
  const addModuleButton = (
    <Button variant="outline" onClick={onAddModule}>
      <Plus />
      Add module
    </Button>
  );

  if (modules.length === 0) {
    return (
      <EmptyState
        icon={Layers}
        title="No modules yet"
        description="Add a module, then fill it with lessons."
        action={addModuleButton}
      />
    );
  }

  return (
    <div className="space-y-4">
      {modules.map((courseModule, moduleIndex) => (
        <Card key={courseModule._id}>
          <CardHeader>
            <CardTitle>
              {moduleIndex + 1}. {courseModule.title}
            </CardTitle>
            {courseModule.description && (
              <CardDescription>{courseModule.description}</CardDescription>
            )}
            <CardAction>
              <RowActions
                name={courseModule.title}
                isFirst={moduleIndex === 0}
                isLast={moduleIndex === modules.length - 1}
                deleteDescription="Its lessons will no longer be available to students."
                onMove={(direction) => onMoveModule(courseModule, direction)}
                onEdit={() => onEditModule(courseModule)}
                onDelete={() => onDeleteModule(courseModule)}
              />
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-3">
            {courseModule.lessons.length > 0 && (
              <ul className="divide-y rounded-lg border">
                {courseModule.lessons.map((lesson, lessonIndex) => (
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
                      isLast={lessonIndex === courseModule.lessons.length - 1}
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
              aria-label={`Add lesson to ${courseModule.title}`}
              onClick={() => onAddLesson(courseModule)}
            >
              <Plus />
              Add lesson
            </Button>
          </CardContent>
        </Card>
      ))}
      {addModuleButton}
    </div>
  );
}

export default CurriculumEditor;
