import MetricCard from "../../components/ui/MetricCard";
import SectionCard from "../../components/ui/SectionCard";
import { COURSE_STATUS } from "../../constants/courses";
import { useGetCoursesQuery } from "../../store/services/coursesApi";
import { formatPaise } from "../../utils/currency";

function DashboardPage() {
  const { data: courses = [], isLoading, error } = useGetCoursesQuery();

  return (
    <>
      <h1>Unified Dashboard</h1>
      <p className="muted">
        {isLoading
          ? "Loading courses..."
          : error
            ? "Could not load courses."
            : `Loaded ${courses.length} courses.`}
      </p>

      <div className="metrics-grid">
        <MetricCard
          label="Courses"
          value={isLoading ? "..." : courses.length}
          accent="#4ca881"
        />
        <MetricCard label="Quizzes" value="38" accent="#5f7cff" />
        <MetricCard label="Payments" value="$2,410" accent="#e2a72d" />
      </div>

      <SectionCard title="Recent Activity" action="View all">
        <ul className="clean-list">
          {courses.length > 0 ? (
            courses.slice(0, 3).map((course) => (
              <li key={course._id}>
                {course.title} · {formatPaise(course.pricing.amount)}
                {course.status === COURSE_STATUS.DRAFT && " · Draft"}
              </li>
            ))
          ) : (
            <li>No recent course activity.</li>
          )}
        </ul>
      </SectionCard>

      <SectionCard title="Quick Actions" action="Open tools">
        <ul className="clean-list">
          <li>Create lesson</li>
          <li>Attach study PDF</li>
          <li>Review payment status</li>
        </ul>
      </SectionCard>
    </>
  );
}

export default DashboardPage;
