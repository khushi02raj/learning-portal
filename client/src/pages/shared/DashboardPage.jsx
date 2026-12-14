import MetricCard from "../../components/ui/MetricCard";
import SectionCard from "../../components/ui/SectionCard";

function DashboardPage() {
  return (
    <>
      <h1>Unified Dashboard</h1>
      <p className="muted">This is a neutral sample page so you can implement auth and RBAC yourself.</p>

      <div className="metrics-grid">
        <MetricCard label="Courses" value="14" accent="#4ca881" />
        <MetricCard label="Quizzes" value="38" accent="#5f7cff" />
        <MetricCard label="Payments" value="$2,410" accent="#e2a72d" />
      </div>

      <SectionCard title="Recent Activity" action="View all">
        <ul className="clean-list">
          <li>New lesson uploaded: API Authentication Basics</li>
          <li>Quiz 03 published for enrolled students</li>
          <li>Homework pack updated for Module 2</li>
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
