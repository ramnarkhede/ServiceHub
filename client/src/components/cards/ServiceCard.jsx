export default function ServiceCard({
  title,
  city,
  price,
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5">

      <h2 className="text-xl font-bold">
        {title}
      </h2>

      <p>{city}</p>

      <p className="text-blue-700 font-bold">

        ₹{price}

      </p>

      <button className="bg-blue-700 text-white px-4 py-2 rounded mt-4">

        Book Now

      </button>

    </div>
  );
}