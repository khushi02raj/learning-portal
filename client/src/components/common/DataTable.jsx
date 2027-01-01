import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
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

// Each column is { header, cell: (row) => content }.
function DataTable({
  columns,
  rows = [],
  isLoading,
  error,
  onRetry,
  emptyTitle = "Nothing here yet",
}) {
  if (isLoading) return <Skeleton className="h-64 w-full" />;
  if (error) return <ErrorState onRetry={onRetry} />;
  if (rows.length === 0) return <EmptyState title={emptyTitle} />;

  return (
    <Card className="py-0">
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map(({ header }) => (
              <TableHead key={header} className="first:pl-4 last:pr-4">
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row._id}>
              {columns.map(({ header, cell }) => (
                <TableCell key={header} className="first:pl-4 last:pr-4">
                  {cell(row)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}

export default DataTable;
