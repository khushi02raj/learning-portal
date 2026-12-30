import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SectionCard from "../../components/ui/SectionCard";
import { COURSE_STATUS } from "../../constants/courses";
import { useCreateCourseMutation } from "../../store/services/coursesApi";
import { rupeesToPaise } from "../../utils/currency";

function CreateCoursePage() {
  const navigate = useNavigate();
  const [createCourse, { isLoading }] = useCreateCourseMutation();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [published, setPublished] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      await createCourse({
        title: title.trim(),
        description: description.trim() || undefined,
        category: category.trim() || undefined,
        pricing: price === "" ? undefined : { amount: rupeesToPaise(price) },
        status: published ? COURSE_STATUS.PUBLISHED : COURSE_STATUS.DRAFT,
      }).unwrap();

      navigate("/");
    } catch (err) {
      setError(err?.data?.message || "Could not create the course");
    }
  };

  return (
    <>
      <h1>Create Course</h1>
      <SectionCard title="Course details">
        <form className="course-form" onSubmit={handleSubmit}>
          <label>
            Title
            <input
              type="text"
              required
              minLength={2}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </label>
          <label>
            Description
            <textarea
              rows={4}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </label>
          <label>
            Category
            <input
              type="text"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            />
          </label>
          <label>
            Price (₹)
            <input
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
            />
          </label>
          <label className="checkbox-field">
            <input
              type="checkbox"
              checked={published}
              onChange={(event) => setPublished(event.target.checked)}
            />
            Publish now
          </label>
          {error && <p role="alert">{error}</p>}
          <div className="form-actions">
            <button type="submit" disabled={isLoading}>
              {isLoading ? "Creating..." : "Create course"}
            </button>
            <button
              type="button"
              className="ghost-button"
              disabled={isLoading}
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>
        </form>
      </SectionCard>
    </>
  );
}

export default CreateCoursePage;
