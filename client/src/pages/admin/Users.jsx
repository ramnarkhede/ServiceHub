import DashboardLayout from "../../components/layout/DashboardLayout";
import UserTable from "../../components/admin/UserTable";

export default function Users() {
  return (
    <DashboardLayout>
      <h2 className="text-3xl font-bold mb-6">
        Users
      </h2>

      <UserTable />
    </DashboardLayout>
  );
}