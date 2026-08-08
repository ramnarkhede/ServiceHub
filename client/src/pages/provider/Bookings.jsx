import DashboardLayout from "../../components/layout/DashboardLayout";

export default function Bookings() {
  return (
    <DashboardLayout>
      <h2 className="text-3xl font-bold mb-6">
        Service Bookings
      </h2>

      <table className="w-full bg-white rounded-xl shadow">
        <thead>
          <tr>
            <th className="p-3">Customer</th>
            <th>Service</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="p-3">Rahul Sharma</td>
            <td>Electrician</td>
            <td>Pending</td>
          </tr>
        </tbody>
      </table>
    </DashboardLayout>
  );
}