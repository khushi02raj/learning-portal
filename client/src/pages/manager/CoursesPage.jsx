import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Pencil, Plus } from "lucide-react";
import ArchiveCourseButton from "@/components/courses/ArchiveCourseButton";
import CourseStatusBadge from "@/components/courses/CourseStatusBadge";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ROLES } from "@/constants/roles";
import { getUserDetails } from "@/store/auth/selector";
import { useGetCoursesQuery } from "@/store/services/coursesApi";
import { formatPaise } from "@/utils/currency";

function CoursesPage() {
  const user = useSelector(getUserDetails);
  const {
    data: courses = [],
    isLoading,
    error,
    refetch,
  } = useGetCoursesQuery();
  const isSuperAdmin = user?.role === ROLES.SUPER_ADMIN;

  const renderContent = () => {
    if (isLoading) return <Skeleton className="h-64 w-full" />;

    if (error || courses.length === 0) {
      return (
        <Card className="items-center py-12 text-center">
          <p className="text-sm text-muted-foreground">
            {error
              ? "Could not load courses."
              : "No courses yet. Create the first one."}
          </p>
          {error && (
            <Button variant="outline" onClick={refetch}>
              Try again
            </Button>
          )}
        </Card>
      );
    }

    return (
      <Card className="py-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4">Course</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="pr-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {courses.map((course) => (
              <TableRow key={course._id}>
                <TableCell className="pl-4">
                  <p className="font-medium">{course.title}</p>
                  {course.category && (
                    <p className="text-muted-foreground">{course.category}</p>
                  )}
                </TableCell>
                <TableCell className="tabular-nums">
                  {formatPaise(course.pricing.amount)}
                </TableCell>
                <TableCell>
                  <CourseStatusBadge status={course.status} />
                </TableCell>
                <TableCell className="pr-4 text-right">
                  {(isSuperAdmin || course.createdBy === user?.id) && (
                    <Button variant="ghost" size="icon" asChild>
                      <Link
                        to={`/courses/${course._id}/edit`}
                        aria-label={`Edit ${course.title}`}
                      >
                        <Pencil />
                      </Link>
                    </Button>
                  )}
                  {isSuperAdmin && <ArchiveCourseButton course={course} />}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    );
  };

  return (
    <>
      <PageHeader
        title="Courses"
        description="Create and manage your courses."
        action={
          <Button size="lg" asChild>
            <Link to="/courses/new">
              <Plus />
              New course
            </Link>
          </Button>
        }
      />
      {renderContent()}
    </>
  );
}

export default CoursesPage;
