
const galleryImages = [
  {
    image: "/Image/living.png",
    alt: "Living room setup",
    className: "col-span-2 row-span-2",
  },
  {
    image: "/Image/Syltherine.png",
    alt: "Syltherine chair",
    className: "col-span-3 row-span-2",
  },
  {
    image: "/Image/dining.png",
    alt: "Dining room",
    className: "col-span-3 row-span-3",
  },
  {
    image: "/Image/bedroom.png",
    alt: "Bedroom setup",
    className: "col-span-3 row-span-2",
  },
  {
    image: "/Image/Lolito.png",
    alt: "Lolito sofa",
    className: "col-span-2 row-span-2",
  },
  {
    image: "/Image/Grifo.png",
    alt: "Grifo lamp",
    className: "col-span-2 row-span-2",
  },
  {
    image: "/Image/Respira.png",
    alt: "Respira furniture",
    className: "col-span-3 row-span-2",
  },
  {
    image: "/Image/Potty.png",
    alt: "Potty flower pot",
    className: "col-span-2 row-span-2",
  },
];

export default function ShareSetup() {
  return (
    <section className="w-full overflow-hidden bg-white py-16">
      <div className="mb-10 text-center">
        <p className="text-base font-semibold text-[#616161] md:text-lg">
          Share your setup with
        </p>

        <h2 className="mt-2 text-3xl font-bold text-[#333333] md:text-4xl">
          #FuniroFurniture
        </h2>
      </div>

      <div className="mx-auto grid max-w-[1440px] grid-cols-4 auto-rows-[110px] gap-3 px-5 md:grid-cols-12 md:auto-rows-[90px] md:gap-4">
        {galleryImages.map((item) => (
          <div
            key={item.image}
            className={`overflow-hidden ${item.className}`}
          >
            <img
              src={item.image}
              alt={item.alt}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
