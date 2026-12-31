import { Link, useParams } from "react-router-dom";
import CourseForm from "../../components/courses/CourseForm";
import PageHeader from "../../components/layout/PageHeader";
import { Button } from "../../components/ui/button";
import { Skeleton } from "../../components/ui/skeleton";
import {
  useGetCoursesQuery,
  useUpdateCourseMutation,
} from "../../store/services/coursesApi";

function EditCoursePage() {
  const { courseId } = useParams();
  const { data: courses = [], isLoading, error } = useGetCoursesQuery();
  const [updateCourse, { isLoading: isSaving }] = useUpdateCourseMutation();
  const course = courses.find(({ _id }) => _id === courseId);

  if (isLoading) return <Skeleton className="h-96 w-full" />;
  if (error || !course) {
    return (
      <PageHeader
        title={error ? "Could not load the course" : "Course not found"}
        action={
          <Button variant="outline" asChild>
            <Link to="/courses">Back to courses</Link>
          </Button>
        }
      />
    );
  }

  return (
    <>
      <PageHeader title="Edit course" description={course.title} />
      <CourseForm
        key={course._id}
        course={course}
        submitLabel="Save changes"
        isLoading={isSaving}
        onSubmit={(data) => updateCourse({ id: courseId, data }).unwrap()}
      />
    </>
  );
}

export default EditCoursePage;
