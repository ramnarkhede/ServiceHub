import DashboardLayout from "../../components/layout/DashboardLayout";
import DashboardCards from "../../components/admin/DashboardCards";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <DashboardCards />
    </DashboardLayout>
  );
}