import DashboardLayout from "../../components/layout/DashboardLayout";
import DashboardCards from "../../components/provider/DashboardCards";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">
        Provider Dashboard
      </h1>

      <DashboardCards />
    </DashboardLayout>
  );
}