export default function ProviderTable() {
  return (
    <table className="w-full bg-white rounded-xl shadow">
      <thead>
        <tr>
          <th className="p-3">Provider</th>
          <th>Category</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td className="p-3">ABC Electrical</td>
          <td>Electrician</td>
          <td>
            <button className="bg-green-600 text-white px-3 py-1 rounded">
              Approve
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  );
}