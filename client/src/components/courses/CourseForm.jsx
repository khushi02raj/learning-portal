import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import SectionCard from "../ui/SectionCard";
import { COURSE_STATUS } from "../../constants/courses";
import { paiseToRupees, rupeesToPaise } from "../../utils/currency";

function CourseForm({ course, submitLabel, isLoading, onSubmit }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState(course?.title ?? "");
  const [description, setDescription] = useState(course?.description ?? "");
  const [category, setCategory] = useState(course?.category ?? "");
  const [price, setPrice] = useState(
    course ? String(paiseToRupees(course.pricing.amount)) : "",
  );
  const [published, setPublished] = useState(
    course?.status === COURSE_STATUS.PUBLISHED,
  );
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        category: category.trim(),
        pricing: { amount: rupeesToPaise(price), currency: "INR" },
        status: published ? COURSE_STATUS.PUBLISHED : COURSE_STATUS.DRAFT,
      });
      toast.success("Course saved");
      navigate("/courses");
    } catch (err) {
      setError(err?.data?.message || "Could not save the course");
    }
  };

  return (
    <SectionCard title="Course details">
      <form className="max-w-2xl space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            required
            minLength={2}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            rows={4}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Input
              id="category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="price">Price (₹)</Label>
            <Input
              id="price"
              type="number"
              min="0"
              step="0.01"
              placeholder="Leave empty for free"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
            />
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 rounded-lg border p-4">
          <div className="space-y-1">
            <Label htmlFor="published">Published</Label>
            <p id="published-help" className="text-sm text-muted-foreground">
              Students can only see published courses.
            </p>
          </div>
          <Switch
            id="published"
            aria-describedby="published-help"
            checked={published}
            onCheckedChange={setPublished}
          />
        </div>
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <div className="flex gap-3">
          <Button type="submit" size="lg" disabled={isLoading}>
            {isLoading ? "Saving..." : submitLabel}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            disabled={isLoading}
            onClick={() => navigate("/courses")}
          >
            Cancel
          </Button>
        </div>
      </form>
    </SectionCard>
  );
}

export default CourseForm;
