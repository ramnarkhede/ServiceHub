import DashboardSidebar from "./DashboardSidebar";
import DashboardNavbar from "./DashboardNavbar";

export default function DashboardLayout({
  children,
}) {
  return (
    <div className="flex">

      <DashboardSidebar />

      <div className="flex-1">

        <DashboardNavbar />

        <main className="p-8">

          {children}

        </main>

      </div>

    </div>
  );
}