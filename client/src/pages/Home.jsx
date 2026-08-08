import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import CategoryCard from "../components/cards/CategoryCard";
import ServiceCard from "../components/cards/ServiceCard";

export default function Home() {
  const categories = [
    {
      title: "Electrician",
      image: "/categories/electrician.jpg",
    },
    {
      title: "Plumber",
      image: "/categories/plumber.jpg",
    },
    {
      title: "Tutor",
      image: "/categories/tutor.jpg",
    },
    {
      title: "Painter",
      image: "/categories/painter.jpg",
    },
    {
      title: "Cleaner",
      image: "/categories/cleaner.jpg",
    },
    {
      title: "AC Repair",
      image: "/categories/ac-repair.jpg",
    },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-blue-700 text-white py-20">
        <div className="max-w-6xl mx-auto text-center px-4">

          <h1 className="text-4xl md:text-5xl font-bold">
            Find Trusted Local Services
          </h1>

          <p className="mt-6 text-lg md:text-xl">
            Book electricians, plumbers, tutors and more.
          </p>

          <input
            className="mt-8 p-4 rounded-lg w-full max-w-xl text-black outline-none"
            placeholder="Search for a service..."
          />

        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto py-16 px-4">

        <h2 className="text-3xl font-bold mb-8">
          Popular Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

          {categories.map((cat) => (
            <CategoryCard
              key={cat.title}
              title={cat.title}
              image={cat.image}
            />
          ))}

        </div>

      </section>

      {/* Featured Services */}
      <section className="max-w-6xl mx-auto py-10 px-4">

        <h2 className="text-3xl font-bold mb-8">
          Featured Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <ServiceCard
            title="Electrician"
            city="Pune"
            price={499}
          />

          <ServiceCard
            title="Plumber"
            city="Mumbai"
            price={399}
          />

          <ServiceCard
            title="Math Tutor"
            city="Nagpur"
            price={699}
          />

        </div>

      </section>

      <Footer />
    </>
  );
}