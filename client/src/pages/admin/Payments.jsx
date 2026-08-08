import DashboardLayout from "../../components/layout/DashboardLayout";

export default function Payments() {
  return (
    <DashboardLayout>
      <h2 className="text-3xl font-bold mb-6">
        Payments
      </h2>

      <div className="bg-white rounded-xl shadow p-6">
        Total Revenue: <strong>₹1,25,000</strong>
      </div>
    </DashboardLayout>
  );
}