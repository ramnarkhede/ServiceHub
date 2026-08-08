import DashboardLayout from "../../components/layout/DashboardLayout";
import ProviderTable from "../../components/admin/ProviderTable";

export default function Providers() {
  return (
    <DashboardLayout>
      <h2 className="text-3xl font-bold mb-6">
        Providers
      </h2>

      <ProviderTable />
    </DashboardLayout>
  );
}