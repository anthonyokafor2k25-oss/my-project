
import { Link } from "react-router-dom";

export default function ShopBanner() {
  return (
    <section
      className="relative flex h-75 w-full items-center justify-center bg-cover bg-center md:h-79"
      style={{ backgroundImage: "url('/Image/hero.png')" }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-white/55" />

      {/* Banner Content */}
      <div className="relative z-10 text-center">
        <h1 className="text-4xl font-medium text-black md:text-5xl">
          Shop
        </h1>

        {/* Breadcrumb */}
        <div className="mt-3 flex items-center justify-center gap-3 text-sm">
          <Link to="/" className="font-semibold text-black">
            Home
          </Link>

          <span className="text-lg">›</span>

          <span className="text-[#333333]">Shop</span>
        </div>
      </div>
    </section>
  );
}
