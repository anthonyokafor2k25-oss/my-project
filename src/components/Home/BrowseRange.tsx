const categories = [
  {
    name: "Dining",
    image: '/Image/dining.png',
  },
  {
    name: "Living",
    image: '/Image/bedroom.png',
  },
  {
    name: "Bedroom",
    image: '/Image/living.png',
  },
];

function BrowseRange() {
  return (
    <section className="w-full bg-white px-5 py-16 sm:px-8 lg:px-12 lg:py-20">

      {/* Section heading */}
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <h2 className="mb-3 text-3xl font-bold text-[#333333] sm:text-4xl">
          Browse The Range
        </h2>

        <p className="text-sm text-gray-500 sm:text-lg">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>

      {/* Category cards */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

        {categories.map((category) => (
          <div
            key={category.name}
            className="group text-center"
          >
            <div className="overflow-hidden rounded-lg">
              <img
                src={category.image}
                alt={category.name}
                className="h-95 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-105 lg:h-112.5"
              />
            </div>

            <h3 className="mt-6 text-xl font-bold text-[#333333] sm:text-2xl">
              {category.name}
            </h3>
          </div>
        ))}

      </div>
    </section>
  );
}

export default BrowseRange;
