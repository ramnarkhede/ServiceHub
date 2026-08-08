export default function ServiceTable() {
  return (
    <table className="w-full bg-white shadow rounded-xl">
      <thead>
        <tr>
          <th className="p-3">Service</th>
          <th>Category</th>
          <th>Price</th>
          <th>City</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td className="p-3">Electrician</td>
          <td>Electrical</td>
          <td>₹499</td>
          <td>Pune</td>
        </tr>
      </tbody>
    </table>
  );
}