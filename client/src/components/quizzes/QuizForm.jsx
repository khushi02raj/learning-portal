import { useState } from "react";
import { Plus } from "lucide-react";
import FormField from "@/components/common/FormField";
import QuizQuestionEditor from "@/components/quizzes/QuizQuestionEditor";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SectionCard from "@/components/ui/SectionCard";

const createItem = (question) => ({ key: crypto.randomUUID(), question });

const createEmptyQuestion = () => ({
  text: "",
  options: ["", ""],
  correctOption: null,
});

function QuizForm({ quiz, isLoading, onSubmit, onCancel }) {
  const [title, setTitle] = useState(quiz?.title ?? "");
  const [passPercentage, setPassPercentage] = useState(
    String(quiz?.passPercentage ?? 60),
  );
  const [items, setItems] = useState(() =>
    (quiz?.questions ?? [createEmptyQuestion()]).map(createItem),
  );
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const questions = items.map(({ question }) => question);
    if (questions.some(({ correctOption }) => correctOption === null)) {
      setError("Select the correct option for every question.");
      return;
    }

    try {
      await onSubmit({
        title: title.trim(),
        passPercentage: Number(passPercentage),
        questions,
      });
    } catch (err) {
      setError(err?.data?.message || "Could not save the quiz");
    }
  };

  return (
    <form className="max-w-3xl space-y-4" onSubmit={handleSubmit}>
      <SectionCard title="Quiz details">
        <div className="grid gap-4 sm:grid-cols-[1fr_10rem]">
          <FormField id="quiz-title" label="Title">
            <Input
              id="quiz-title"
              required
              minLength={2}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </FormField>
          <FormField id="quiz-pass" label="Pass mark (%)">
            <Input
              id="quiz-pass"
              type="number"
              required
              min="1"
              max="100"
              value={passPercentage}
              onChange={(event) => setPassPercentage(event.target.value)}
            />
          </FormField>
        </div>
      </SectionCard>

      {items.map(({ key, question }, index) => (
        <QuizQuestionEditor
          key={key}
          number={index + 1}
          question={question}
          onChange={(nextQuestion) =>
            setItems((current) =>
              current.map((item) =>
                item.key === key ? { key, question: nextQuestion } : item,
              ),
            )
          }
          onRemove={() =>
            setItems((current) => current.filter((item) => item.key !== key))
          }
        />
      ))}

      <Button
        type="button"
        variant="outline"
        onClick={() =>
          setItems((current) => [...current, createItem(createEmptyQuestion())])
        }
      >
        <Plus />
        Add question
      </Button>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="flex gap-3">
        <Button
          type="submit"
          size="lg"
          disabled={isLoading || items.length === 0}
        >
          {isLoading ? "Saving..." : "Save quiz"}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          disabled={isLoading}
          onClick={onCancel}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

export default QuizForm;
