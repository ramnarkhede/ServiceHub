import { Link } from "react-router-dom";

export default function DashboardSidebar() {
  return (
    <aside className="w-64 bg-blue-700 text-white min-h-screen p-5">
      <h2 className="text-2xl font-bold mb-8">
        ServiceHub
      </h2>

      <nav className="flex flex-col gap-4">

        <Link to="/customer/dashboard">
          Dashboard
        </Link>

        <Link to="/customer/profile">
          Profile
        </Link>

        <Link to="/customer/bookings">
          My Bookings
        </Link>

        <Link to="/">
          Home
        </Link>

      </nav>
    </aside>
  );
}