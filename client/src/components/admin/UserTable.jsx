export default function UserTable() {
  return (
    <table className="w-full bg-white rounded-xl shadow">
      <thead>
        <tr>
          <th className="p-3">Name</th>
          <th>Email</th>
          <th>Role</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td className="p-3">Rahul Sharma</td>
          <td>rahul@gmail.com</td>
          <td>Customer</td>
        </tr>
      </tbody>
    </table>
  );
}