import { CirclePlay, FileText, NotebookText } from "lucide-react";
import { LESSON_TYPES } from "@/constants/lessons";

const icons = {
  [LESSON_TYPES.VIDEO]: CirclePlay,
  [LESSON_TYPES.TEXT]: NotebookText,
  [LESSON_TYPES.PDF]: FileText,
};

function LessonTypeIcon({ type }) {
  const Icon = icons[type] ?? NotebookText;

  return (
    <Icon
      className="size-4 shrink-0 text-muted-foreground"
      aria-hidden="true"
    />
  );
}

export default LessonTypeIcon;
