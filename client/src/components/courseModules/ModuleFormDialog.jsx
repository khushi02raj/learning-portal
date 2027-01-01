import FormDialog from "@/components/common/FormDialog";
import FormField from "@/components/common/FormField";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function ModuleFormDialog({ open, onOpenChange, courseModule, onSubmit }) {
  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={courseModule ? "Edit module" : "Add module"}
      description="Modules group related lessons together."
      submitLabel={courseModule ? "Save changes" : "Add module"}
      onSubmit={({ title, description }) =>
        onSubmit({ title: title.trim(), description: description.trim() })
      }
    >
      <FormField id="module-title" label="Title">
        <Input
          id="module-title"
          name="title"
          required
          minLength={2}
          defaultValue={courseModule?.title}
        />
      </FormField>
      <FormField id="module-description" label="Description">
        <Textarea
          id="module-description"
          name="description"
          rows={3}
          defaultValue={courseModule?.description}
        />
      </FormField>
    </FormDialog>
  );
}

export default ModuleFormDialog;
