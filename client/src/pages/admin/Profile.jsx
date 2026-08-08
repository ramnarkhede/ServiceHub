import DashboardLayout from "../../components/layout/DashboardLayout";

export default function Profile() {
  return (
    <DashboardLayout>
      <h2 className="text-3xl font-bold mb-6">
        Admin Profile
      </h2>

      <div className="bg-white shadow rounded-xl p-6">
        <p>Name: Admin</p>
        <p>Email: admin@servicehub.com</p>
      </div>
    </DashboardLayout>
  );
}