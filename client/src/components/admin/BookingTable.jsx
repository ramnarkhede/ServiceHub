export default function BookingTable() {
  return (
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
          <td className="p-3">Rahul</td>
          <td>Electrician</td>
          <td>Completed</td>
        </tr>
      </tbody>
    </table>
  );
}