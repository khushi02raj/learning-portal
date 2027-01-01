import DataTable from "@/components/common/DataTable";
import OrderStatusBadge from "@/components/orders/OrderStatusBadge";
import PersonCell from "@/components/users/PersonCell";
import { formatPaise } from "@/utils/currency";
import { formatDate } from "@/utils/date";

const columns = [
  { header: "Student", cell: ({ student }) => <PersonCell person={student} /> },
  { header: "Course", cell: ({ course }) => course.title },
  {
    header: "Amount",
    cell: ({ amount }) => (
      <span className="tabular-nums">{formatPaise(amount)}</span>
    ),
  },
  { header: "Date", cell: ({ createdAt }) => formatDate(createdAt) },
  {
    header: "Status",
    cell: ({ status }) => <OrderStatusBadge status={status} />,
  },
];

function OrderTable({ orders, ...tableProps }) {
  return (
    <DataTable
      columns={columns}
      rows={orders}
      emptyTitle="No orders yet"
      {...tableProps}
    />
  );
}

export default OrderTable;
