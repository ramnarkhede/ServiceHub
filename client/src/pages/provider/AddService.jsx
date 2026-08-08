import DashboardLayout from "../../components/layout/DashboardLayout";
import ServiceForm from "../../components/provider/ServiceForm";

export default function AddService() {
  return (
    <DashboardLayout>
      <h2 className="text-3xl font-bold mb-6">
        Add Service
      </h2>

      <ServiceForm />
    </DashboardLayout>
  );
}