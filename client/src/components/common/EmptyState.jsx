import { Card } from "@/components/ui/card";

function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <Card className="items-center gap-3 px-4 py-12 text-center">
      {Icon && (
        <span className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Icon className="size-5" aria-hidden="true" />
        </span>
      )}
      <div className="space-y-1">
        <p className="font-medium">{title}</p>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {action}
    </Card>
  );
}

export default EmptyState;
