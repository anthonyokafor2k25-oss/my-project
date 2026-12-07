import { Link } from "react-router-dom";
import { Mountain } from "lucide-react";

function About() {
  return (
    <>
      {/* About Banner */}
      <section className="relative flex h-[300px] items-center justify-center overflow-hidden sm:h-[350px]">

        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/Image/hero.png"
            alt="About Furniro"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-white/55 backdrop-blur-[2px]" />
        </div>

        {/* Banner Content */}
        <div className="relative z-10 text-center">

          <Mountain
            size={42}
            strokeWidth={1.8}
            className="mx-auto mb-3 text-[#B88E2F]"
          />

          <h1 className="text-4xl font-medium text-black sm:text-5xl">
            About
          </h1>

          {/* Breadcrumb */}
          <div className="mt-4 flex items-center justify-center gap-3 text-base">

            <Link
              to="/"
              className="font-semibold text-black hover:text-[#B88E2F]"
            >
              Home
            </Link>

            <span className="text-xl">›</span>

            <span className="text-gray-700">
              About
            </span>

          </div>
        </div>
      </section>
    </>
  );
}

export default About;