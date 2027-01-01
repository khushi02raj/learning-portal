import { CircleCheck, CircleX } from "lucide-react";
import EmptyState from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";

function QuizResult({ score, total, passed, onRetry }) {
  return (
    <EmptyState
      icon={passed ? CircleCheck : CircleX}
      title={passed ? "You passed" : "Not passed yet"}
      description={`You answered ${score} of ${total} questions correctly.`}
      action={
        onRetry && (
          <Button variant="outline" onClick={onRetry}>
            Try again
          </Button>
        )
      }
    />
  );
}

export default QuizResult;
