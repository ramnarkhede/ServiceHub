import DashboardLayout from "../../components/layout/DashboardLayout";

export default function Dashboard() {
  return (
    <DashboardLayout>

      <h2 className="text-3xl font-bold mb-8">

        Welcome Back 👋

      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-white shadow rounded-xl p-6">

          <h3>Total Bookings</h3>

          <p className="text-4xl font-bold mt-4">

            12

          </p>

        </div>

        <div className="bg-white shadow rounded-xl p-6">

          <h3>Completed</h3>

          <p className="text-4xl font-bold mt-4">

            8

          </p>

        </div>

        <div className="bg-white shadow rounded-xl p-6">

          <h3>Pending</h3>

          <p className="text-4xl font-bold mt-4">

            4

          </p>

        </div>

      </div>

    </DashboardLayout>
  );
}