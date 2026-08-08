import DashboardLayout from "../../components/layout/DashboardLayout";
import ServiceTable from "../../components/provider/ServiceTable";

export default function MyServices() {
  return (
    <DashboardLayout>
      <h2 className="text-3xl font-bold mb-6">
        My Services
      </h2>

      <ServiceTable />
    </DashboardLayout>
  );
}