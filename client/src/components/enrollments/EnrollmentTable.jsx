import DataTable from "@/components/common/DataTable";
import PersonCell from "@/components/users/PersonCell";
import { formatDate } from "@/utils/date";

const columns = [
  { header: "Student", cell: ({ student }) => <PersonCell person={student} /> },
  { header: "Enrolled", cell: ({ enrolledAt }) => formatDate(enrolledAt) },
  {
    header: "Progress",
    cell: ({ progress }) => (
      <span className="tabular-nums">{Math.round(progress)}%</span>
    ),
  },
];

function EnrollmentTable({ enrollments, ...tableProps }) {
  return (
    <DataTable
      columns={columns}
      rows={enrollments}
      emptyTitle="No students enrolled yet"
      {...tableProps}
    />
  );
}

export default EnrollmentTable;
