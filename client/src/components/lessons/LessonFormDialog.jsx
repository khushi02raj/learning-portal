import { useState } from "react";
import FormDialog from "@/components/common/FormDialog";
import FormField from "@/components/common/FormField";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { LESSON_TYPE_LABELS, LESSON_TYPES } from "@/constants/lessons";

function LessonFields({ lesson }) {
  const [type, setType] = useState(lesson?.type ?? LESSON_TYPES.VIDEO);

  return (
    <>
      <FormField id="lesson-title" label="Title">
        <Input
          id="lesson-title"
          name="title"
          required
          minLength={2}
          defaultValue={lesson?.title}
        />
      </FormField>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="lesson-type" label="Type">
          <Select name="type" value={type} onValueChange={setType}>
            <SelectTrigger id="lesson-type" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(LESSON_TYPE_LABELS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>
        <FormField id="lesson-duration" label="Duration (minutes)">
          <Input
            id="lesson-duration"
            name="durationMinutes"
            type="number"
            min="1"
            step="1"
            defaultValue={lesson?.durationMinutes}
          />
        </FormField>
      </div>
      {type === LESSON_TYPES.TEXT ? (
        <FormField id="lesson-content" label="Content">
          <Textarea
            id="lesson-content"
            name="content"
            rows={8}
            required
            defaultValue={lesson?.content}
          />
        </FormField>
      ) : (
        <FormField id="lesson-url" label={`${LESSON_TYPE_LABELS[type]} link`}>
          <Input
            id="lesson-url"
            name="url"
            type="url"
            required
            pattern="https?://.+"
            placeholder="https://"
            defaultValue={lesson?.url}
          />
        </FormField>
      )}
    </>
  );
}

function LessonFormDialog({ open, onOpenChange, lesson, onSubmit }) {
  const handleSubmit = ({ durationMinutes, ...values }) =>
    onSubmit({
      ...values,
      title: values.title.trim(),
      durationMinutes: durationMinutes ? Number(durationMinutes) : undefined,
    });

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={lesson ? "Edit lesson" : "Add lesson"}
      description="Students see lessons in the order you arrange them."
      submitLabel={lesson ? "Save changes" : "Add lesson"}
      onSubmit={handleSubmit}
    >
      <LessonFields lesson={lesson} />
    </FormDialog>
  );
}

export default LessonFormDialog;
