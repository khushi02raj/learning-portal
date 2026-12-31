import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CourseStatusBadge from "@/components/courses/CourseStatusBadge";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import MetricCard from "@/components/ui/MetricCard";
import SectionCard from "@/components/ui/SectionCard";
import { Skeleton } from "@/components/ui/skeleton";
import { COURSE_STATUS } from "@/constants/courses";
import { COURSE_EDITORS } from "@/constants/roles";
import { getUserDetails } from "@/store/auth/selector";
import { useGetCoursesQuery } from "@/store/services/coursesApi";
import { formatPaise } from "@/utils/currency";

function DashboardPage() {
  const user = useSelector(getUserDetails);
  const {
    data: courses = [],
    isLoading,
    error,
    refetch,
  } = useGetCoursesQuery();
  const canEditCourses = COURSE_EDITORS.includes(user?.role);
  const publishedCount = courses.filter(
    ({ status }) => status === COURSE_STATUS.PUBLISHED,
  ).length;

  return (
    <>
      <PageHeader
        title={`Welcome, ${user?.name}`}
        description={
          canEditCourses
            ? "Here is an overview of your courses."
            : "Here are the courses available to you."
        }
      />

      {error ? (
        <SectionCard title="Could not load courses">
          <Button variant="outline" onClick={refetch}>
            Try again
          </Button>
        </SectionCard>
      ) : (
        <div className="space-y-6">
          {canEditCourses && (
            <div className="grid gap-4 sm:grid-cols-3">
              <MetricCard
                label="Total courses"
                value={courses.length}
                isLoading={isLoading}
              />
              <MetricCard
                label="Published"
                value={publishedCount}
                isLoading={isLoading}
              />
              <MetricCard
                label="Drafts"
                value={courses.length - publishedCount}
                isLoading={isLoading}
              />
            </div>
          )}

          <SectionCard
            title={canEditCourses ? "Recent courses" : "Courses"}
            action={
              canEditCourses && (
                <Button variant="outline" size="sm" asChild>
                  <Link to="/courses">View all</Link>
                </Button>
              )
            }
          >
            {isLoading ? (
              <Skeleton className="h-24 w-full" />
            ) : courses.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No courses yet.
              </p>
            ) : (
              <ul className="divide-y">
                {(canEditCourses ? courses.slice(0, 5) : courses).map(
                  (course) => (
                    <li
                      key={course._id}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium">{course.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatPaise(course.pricing.amount)}
                        </p>
                      </div>
                      {canEditCourses && (
                        <CourseStatusBadge status={course.status} />
                      )}
                    </li>
                  ),
                )}
              </ul>
            )}
          </SectionCard>
        </div>
      )}
    </>
  );
}

export default DashboardPage;
