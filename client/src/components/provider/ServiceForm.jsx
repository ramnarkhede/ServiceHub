import { useState } from "react";

export default function ServiceForm() {
  const [service, setService] = useState({
    title: "",
    category: "",
    price: "",
    city: "",
    description: "",
  });

  const handleChange = (e) => {
    setService({
      ...service,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = (e) => {
    e.preventDefault();

    console.log(service);
  };

  return (
    <form
      onSubmit={submitHandler}
      className="bg-white p-6 rounded-xl shadow"
    >
      <input
        className="border p-3 w-full mb-4"
        placeholder="Service Title"
        name="title"
        onChange={handleChange}
      />

      <input
        className="border p-3 w-full mb-4"
        placeholder="Category"
        name="category"
        onChange={handleChange}
      />

      <input
        className="border p-3 w-full mb-4"
        placeholder="Price"
        name="price"
        onChange={handleChange}
      />

      <input
        className="border p-3 w-full mb-4"
        placeholder="City"
        name="city"
        onChange={handleChange}
      />

      <textarea
        className="border p-3 w-full mb-4"
        placeholder="Description"
        name="description"
        rows="5"
        onChange={handleChange}
      />

      <button
        className="bg-blue-700 text-white px-5 py-3 rounded"
      >
        Save Service
      </button>
    </form>
  );
}