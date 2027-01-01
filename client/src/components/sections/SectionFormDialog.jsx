import FormDialog from "@/components/common/FormDialog";
import FormField from "@/components/common/FormField";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function SectionFormDialog({ open, onOpenChange, section, onSubmit }) {
  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={section ? "Edit section" : "Add section"}
      description="Sections group related lessons together."
      submitLabel={section ? "Save changes" : "Add section"}
      onSubmit={({ title, description }) =>
        onSubmit({ title: title.trim(), description: description.trim() })
      }
    >
      <FormField id="section-title" label="Title">
        <Input
          id="section-title"
          name="title"
          required
          minLength={2}
          defaultValue={section?.title}
        />
      </FormField>
      <FormField id="section-description" label="Description">
        <Textarea
          id="section-description"
          name="description"
          rows={3}
          defaultValue={section?.description}
        />
      </FormField>
    </FormDialog>
  );
}

export default SectionFormDialog;
