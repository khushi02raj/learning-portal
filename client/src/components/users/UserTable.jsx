import DataTable from "@/components/common/DataTable";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import PersonCell from "@/components/users/PersonCell";

function UserTable({ users, currentUserId, onToggleActive, ...tableProps }) {
  const columns = [
    { header: "User", cell: (user) => <PersonCell person={user} /> },
    {
      header: "Role",
      cell: ({ role }) => (
        <Badge variant="secondary" className="capitalize">
          {role.replace("_", " ")}
        </Badge>
      ),
    },
    {
      header: "Active",
      cell: (user) => (
        <Switch
          aria-label={`${user.name} is active`}
          checked={user.isActive}
          disabled={user._id === currentUserId}
          onCheckedChange={(isActive) => onToggleActive(user, isActive)}
        />
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      rows={users}
      emptyTitle="No users found"
      {...tableProps}
    />
  );
}

export default UserTable;
