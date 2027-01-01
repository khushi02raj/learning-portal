import { useState } from "react";
import ProgressBar from "@/components/common/ProgressBar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import SectionCard from "@/components/ui/SectionCard";

// onSubmit receives { [questionId]: selectedOptionIndex }.
function QuizPlayer({ quiz, isLoading, onSubmit }) {
  const [answers, setAnswers] = useState({});
  const total = quiz.questions.length;
  const answered = Object.keys(answers).length;

  return (
    <form
      className="max-w-3xl space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(answers);
      }}
    >
      <ProgressBar
        value={total === 0 ? 0 : (answered / total) * 100}
        label={`${answered} of ${total} answered`}
      />
      {quiz.questions.map((question, questionIndex) => (
        <SectionCard key={question._id} title={`Question ${questionIndex + 1}`}>
          <p id={`${question._id}-text`} className="mb-4">
            {question.text}
          </p>
          <RadioGroup
            aria-labelledby={`${question._id}-text`}
            value={question._id in answers ? String(answers[question._id]) : ""}
            onValueChange={(value) =>
              setAnswers((current) => ({
                ...current,
                [question._id]: Number(value),
              }))
            }
          >
            {question.options.map((option, index) => {
              const optionId = `${question._id}-${index}`;

              return (
                <Label
                  key={optionId}
                  htmlFor={optionId}
                  className="cursor-pointer gap-3 rounded-lg border p-3 font-normal hover:bg-muted/50 has-data-checked:border-primary has-data-checked:bg-primary/5"
                >
                  <RadioGroupItem id={optionId} value={String(index)} />
                  {option}
                </Label>
              );
            })}
          </RadioGroup>
        </SectionCard>
      ))}
      <Button
        type="submit"
        size="lg"
        disabled={isLoading || total === 0 || answered < total}
      >
        {isLoading ? "Submitting..." : "Submit quiz"}
      </Button>
    </form>
  );
}

export default QuizPlayer;
