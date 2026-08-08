import DashboardLayout from "../../components/layout/DashboardLayout";

export default function MyBookings() {
  return (
    <DashboardLayout>

      <h2 className="text-3xl font-bold mb-6">

        My Bookings

      </h2>

      <table className="w-full bg-white shadow rounded">

        <thead>

          <tr>

            <th className="p-3">Service</th>

            <th>Status</th>

            <th>Price</th>

          </tr>

        </thead>

        <tbody>

          <tr>

            <td className="p-3">
              Electrician
            </td>

            <td>Completed</td>

            <td>₹499</td>

          </tr>

        </tbody>

      </table>

    </DashboardLayout>
  );
}