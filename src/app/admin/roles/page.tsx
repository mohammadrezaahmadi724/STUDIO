import { RolesList } from "@/components/admin/roles-list";
import { getRoles }from "@/lib/data";

export default async function RolesPage() {
  const roles = await getRoles();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Role Management</h1>
        <p className="text-muted-foreground">
          View and manage user roles and permissions.
        </p>
      </div>
      <RolesList roles={roles} />
    </div>
  );
}
