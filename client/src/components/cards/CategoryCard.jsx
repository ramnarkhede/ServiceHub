export default function CategoryCard({
  title,
  image,
}) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg p-6 cursor-pointer">

      <img
        src={image}
        alt={title}
        className="h-20 mx-auto"
      />

      <h3 className="text-center mt-4 font-semibold">
        {title}
      </h3>

    </div>
  );
}