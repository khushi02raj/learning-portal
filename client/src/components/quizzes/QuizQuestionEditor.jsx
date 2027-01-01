import { useId } from "react";
import { Plus, Trash2, X } from "lucide-react";
import FormField from "@/components/common/FormField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import SectionCard from "@/components/ui/SectionCard";

const MIN_OPTIONS = 2;
const MAX_OPTIONS = 6;

function QuizQuestionEditor({ number, question, onChange, onRemove }) {
  const id = useId();
  const { text, options, correctOption } = question;

  const updateOption = (index, value) =>
    onChange({
      ...question,
      options: options.map((option, i) => (i === index ? value : option)),
    });

  const removeOption = (index) => {
    let nextCorrect = correctOption;
    if (correctOption === index) nextCorrect = null;
    else if (correctOption > index) nextCorrect = correctOption - 1;

    onChange({
      ...question,
      options: options.filter((_, i) => i !== index),
      correctOption: nextCorrect,
    });
  };

  return (
    <SectionCard
      title={`Question ${number}`}
      action={
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={`Remove question ${number}`}
          onClick={onRemove}
        >
          <Trash2 />
        </Button>
      }
    >
      <div className="space-y-4">
        <FormField id={`${id}-text`} label="Question">
          <Input
            id={`${id}-text`}
            required
            value={text}
            onChange={(event) =>
              onChange({ ...question, text: event.target.value })
            }
          />
        </FormField>
        <div className="space-y-2">
          <p id={`${id}-options`} className="text-sm font-medium">
            Options (select the correct one)
          </p>
          <RadioGroup
            aria-labelledby={`${id}-options`}
            value={correctOption === null ? "" : String(correctOption)}
            onValueChange={(value) =>
              onChange({ ...question, correctOption: Number(value) })
            }
          >
            {options.map((option, index) => (
              <div key={index} className="flex items-center gap-3">
                <RadioGroupItem
                  value={String(index)}
                  aria-label={`Option ${index + 1} is correct`}
                />
                <Input
                  required
                  aria-label={`Option ${index + 1}`}
                  placeholder={`Option ${index + 1}`}
                  value={option}
                  onChange={(event) => updateOption(index, event.target.value)}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Remove option ${index + 1}`}
                  disabled={options.length <= MIN_OPTIONS}
                  onClick={() => removeOption(index)}
                >
                  <X />
                </Button>
              </div>
            ))}
          </RadioGroup>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={options.length >= MAX_OPTIONS}
            onClick={() => onChange({ ...question, options: [...options, ""] })}
          >
            <Plus />
            Add option
          </Button>
        </div>
      </div>
    </SectionCard>
  );
}

export default QuizQuestionEditor;
