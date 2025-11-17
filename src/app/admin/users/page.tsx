import { UsersTable } from "@/components/admin/users-table";
import { getRoles, getUsers } from "@/lib/data";

export default async function UsersPage() {
    const users = await getUsers();
    const roles = await getRoles();
  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
        <p className="text-muted-foreground">
          View, manage, and assign roles to users in the system.
        </p>
      </div>
      <UsersTable users={users} roles={roles} />
    </div>
  );
}
