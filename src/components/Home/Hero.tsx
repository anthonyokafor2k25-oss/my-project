
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      className="
        relative flex min-h-150 w-full
        items-center justify-end
        bg-cover bg-center bg-no-repeat
        px-5 py-10
        sm:px-8
        lg:min-h-162.5 lg:px-14
      "
        style={{
        backgroundImage: `url('/Image/hero.png')`,
        }}
    >
      {/* COLLECTION CARD */}
      <div
        className="
          w-full max-w-150
          bg-[#FFF3E3]
          p-7
          sm:p-10
          lg:p-11
        "
      >
        <p className="mb-4 text-sm font-semibold tracking-[3px] text-[#333333]">
          New Arrival
        </p>

        <h1
          className="
            mb-5 max-w-112.5
            text-3xl font-bold leading-tight
            text-[#B88E2F]
            sm:text-4xl
            lg:text-5xl
          "
        >
          Discover Our New Collection
        </h1>

        <p className="mb-8 text-sm leading-relaxed text-[#333333] sm:text-base">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Ut elit tellus, luctus nec ullamcorper mattis.
        </p>

        <Link
          to="/project"
          className="
            inline-flex min-h-16 items-center justify-center
            bg-[#B88E2F] px-10
            text-sm font-bold text-white
            transition duration-300
            hover:bg-[#967326]
          "
        >
          BUY NOW
        </Link>
      </div>
    </section>
  );
}

export default Hero;
