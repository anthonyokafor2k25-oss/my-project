
import { useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";

const rooms = [
  {
    image: "/Image/living.png",
    category: "Living Room",
    title: "Inner Peace",
  },
  {
    image: "/Image/dining.png",
    category: "Dining Room",
    title: "Modern Comfort",
  },
  {
    image: "/Image/bedroom.png",
    category: "Bedroom",
    title: "Cozy Retreat",
  },
];

export default function RoomInspiration() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextIndex = (activeIndex + 1) % rooms.length;
  const thirdIndex = (activeIndex + 2) % rooms.length;

  const activeRoom = rooms[activeIndex];
  const nextRoom = rooms[nextIndex];
  const thirdRoom = rooms[thirdIndex];

  return (
    <section className="w-full overflow-hidden bg-[#FCF8F3] py-16 lg:py-20">
      <div className="mx-auto grid max-w-360 grid-cols-1 items-center gap-10 px-5 md:px-10 lg:grid-cols-[0.9fr_1.1fr_1fr] lg:gap-6 lg:pl-20 lg:pr-0">

        {/* Left Content */}
        <div className="max-w-100">
          <h2 className="text-3xl font-bold leading-tight text-[#333333] md:text-4xl lg:text-[40px]">
            50+ Beautiful rooms inspiration
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#616161]">
            Our designer already made a lot of beautiful
            prototype of rooms that inspire you
          </p>

          <button className="mt-6 bg-[#B88E2F] px-9 py-3 text-sm font-semibold text-white transition hover:bg-[#967324]">
            Explore More
          </button>
        </div>

        {/* Featured Room */}
        <div className="relative h-[450px] overflow-hidden md:h-[580px]">
          <img
            src={activeRoom.image}
            alt={activeRoom.title}
            className="h-full w-full object-cover"
          />

          <div className="absolute bottom-6 left-6 flex items-end">
            <div className="bg-white/80 px-6 py-5 backdrop-blur-sm">
              <p className="text-sm text-[#616161]">
                0{activeIndex + 1} ── {activeRoom.category}
              </p>

              <h3 className="mt-2 text-2xl font-bold text-[#333333]">
                {activeRoom.title}
              </h3>
            </div>

            <button
              onClick={() => setActiveIndex(nextIndex)}
              aria-label="Next room"
              className="flex h-12 w-12 items-center justify-center bg-[#B88E2F] text-white transition hover:bg-[#967324]"
            >
              <ArrowRight size={22} />
            </button>
          </div>
        </div>

        {/* Room Preview */}
        <div className="min-w-0">
          <div className="relative flex h-[450px] gap-5 overflow-hidden md:h-[580px]">
            <img
              src={nextRoom.image}
              alt={nextRoom.title}
              className="h-[80%] w-[85%] shrink-0 object-cover"
            />

            <div className="relative h-[80%] min-w-[15%]">
              <img
                src={thirdRoom.image}
                alt={thirdRoom.title}
                className="h-full w-full object-cover"
              />
            </div>

            <button
              onClick={() => setActiveIndex(nextIndex)}
              aria-label="Next room"
              className="absolute right-5 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#B88E2F] shadow-md transition hover:bg-[#B88E2F] hover:text-white"
            >
              <ChevronRight size={25} />
            </button>
          </div>

          {/* Carousel Dots */}
          <div className="mt-6 flex items-center justify-center gap-5 lg:justify-start">
            {rooms.map((room, index) => (
              <button
                key={room.title}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${room.title}`}
                className={`h-3 w-3 rounded-full transition ${
                  activeIndex === index
                    ? "scale-125 border-[3px] border-[#B88E2F] bg-white"
                    : "bg-[#D8D8D8] hover:bg-[#B88E2F]"
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
