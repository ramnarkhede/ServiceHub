import DashboardLayout from "../../components/layout/DashboardLayout";

export default function Earnings() {
  return (
    <DashboardLayout>
      <h2 className="text-3xl font-bold mb-6">
        Earnings
      </h2>

      <div className="bg-white shadow rounded-xl p-8">
        <h3 className="text-2xl font-bold">
          ₹42,500
        </h3>

        <p className="text-gray-500 mt-3">
          Total Earnings
        </p>
      </div>
    </DashboardLayout>
  );
}