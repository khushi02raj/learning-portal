import { ArrowDown, ArrowUp, Pencil, Trash2 } from "lucide-react";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { Button } from "@/components/ui/button";

function RowActions({
  name,
  isFirst,
  isLast,
  deleteDescription,
  onMove,
  onEdit,
  onDelete,
}) {
  return (
    <div className="flex shrink-0">
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={`Move ${name} up`}
        disabled={isFirst}
        onClick={() => onMove("up")}
      >
        <ArrowUp />
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={`Move ${name} down`}
        disabled={isLast}
        onClick={() => onMove("down")}
      >
        <ArrowDown />
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={`Edit ${name}`}
        onClick={onEdit}
      >
        <Pencil />
      </Button>
      <ConfirmDialog
        trigger={
          <Button variant="ghost" size="icon-sm" aria-label={`Delete ${name}`}>
            <Trash2 />
          </Button>
        }
        title={`Delete "${name}"?`}
        description={deleteDescription}
        confirmLabel="Delete"
        variant="destructive"
        onConfirm={onDelete}
      />
    </div>
  );
}

export default RowActions;
