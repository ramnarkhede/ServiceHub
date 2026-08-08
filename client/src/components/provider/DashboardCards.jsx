export default function DashboardCards() {
  const cards = [
    { title: "Total Services", value: 8 },
    { title: "Bookings", value: 45 },
    { title: "Completed", value: 37 },
    { title: "Revenue", value: "₹42,500" },
  ];

  return (
    <div className="grid md:grid-cols-4 gap-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-xl shadow p-6"
        >
          <h3 className="text-gray-500">{card.title}</h3>

          <p className="text-3xl font-bold mt-3">
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}