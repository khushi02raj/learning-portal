import CourseForm from "../../components/courses/CourseForm";
import PageHeader from "../../components/layout/PageHeader";
import { useCreateCourseMutation } from "../../store/services/coursesApi";

function CreateCoursePage() {
  const [createCourse, { isLoading }] = useCreateCourseMutation();

  return (
    <>
      <PageHeader
        title="Create course"
        description="Save it as a draft, or publish it straight away."
      />
      <CourseForm
        submitLabel="Create course"
        isLoading={isLoading}
        onSubmit={(data) => createCourse(data).unwrap()}
      />
    </>
  );
}

export default CreateCoursePage;
