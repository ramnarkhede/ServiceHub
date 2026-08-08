export default function DashboardCards() {
  const stats = [
    { title: "Users", value: 120 },
    { title: "Providers", value: 35 },
    { title: "Bookings", value: 240 },
    { title: "Revenue", value: "₹1,25,000" },
  ];

  return (
    <div className="grid md:grid-cols-4 gap-6">
      {stats.map((item) => (
        <div
          key={item.title}
          className="bg-white shadow rounded-xl p-6"
        >
          <h3 className="text-gray-500">{item.title}</h3>

          <p className="text-3xl font-bold mt-3">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}