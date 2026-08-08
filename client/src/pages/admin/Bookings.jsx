import DashboardLayout from "../../components/layout/DashboardLayout";
import BookingTable from "../../components/admin/BookingTable";

export default function Bookings() {
  return (
    <DashboardLayout>
      <h2 className="text-3xl font-bold mb-6">
        Bookings
      </h2>

      <BookingTable />
    </DashboardLayout>
  );
}