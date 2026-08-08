import { useState } from "react";

export default function ReviewForm() {
  const [rating, setRating] = useState(5);

  return (
    <div className="bg-white shadow rounded-xl p-6">

      <h2 className="text-2xl font-bold mb-5">
        Add Review
      </h2>

      <select
        className="border p-3 w-full mb-4"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      >
        <option value="5">5 Stars</option>
        <option value="4">4 Stars</option>
        <option value="3">3 Stars</option>
        <option value="2">2 Stars</option>
        <option value="1">1 Star</option>
      </select>

      <textarea
        className="border p-3 w-full"
        rows="5"
        placeholder="Write your review..."
      />

      <button className="bg-blue-700 text-white px-5 py-3 rounded mt-5">
        Submit Review
      </button>

    </div>
  );
}