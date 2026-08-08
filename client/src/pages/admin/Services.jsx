import DashboardLayout from "../../components/layout/DashboardLayout";
import ServiceTable from "../../components/admin/ServiceTable";

export default function Services() {
  return (
    <DashboardLayout>
      <h2 className="text-3xl font-bold mb-6">
        Services
      </h2>

      <ServiceTable />
    </DashboardLayout>
  );
}