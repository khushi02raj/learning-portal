import { Progress } from "@/components/ui/progress";

function ProgressBar({ value, label = "Progress" }) {
  const percent = Math.round(value);

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between gap-4 text-sm text-muted-foreground">
        <span>{label}</span>
        <span className="tabular-nums">{percent}%</span>
      </div>
      <Progress
        value={percent}
        aria-label={label}
        aria-valuenow={percent}
        aria-valuetext={`${percent}%`}
      />
    </div>
  );
}

export default ProgressBar;
