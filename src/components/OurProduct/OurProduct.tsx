
import { useNavigate } from "react-router-dom";

import ProductCard from "./ProductCard";
import products from "./Product";

export default function OurProducts() {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-white px-5 py-12 md:px-10 md:py-16">

      {/* Heading */}
      <h2 className="mb-10 text-center text-3xl font-bold text-[#333333]">
        Our Products
      </h2>

      {/* Products Grid */}
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

      {/* Show More */}
      <div className="mt-10 flex justify-center">

        <button
          onClick={() => navigate("/shop")}
          className="min-w-44 border border-[#B88E2F] bg-white px-10 py-3 text-sm font-bold text-[#B88E2F] transition duration-300 hover:bg-[#B88E2F] hover:text-white"
        >
          Show More
        </button>

      </div>

    </section>
  );
}
