
import { useState } from "react";
import ProductCard from "../../OurProduct/ProductCard";
import products from "../../OurProduct/Product";

export default function ProductListing() {
  // Repeat our existing 8 products four times to make 32
  const allProducts = Array.from({ length: 4 }, () => products).flat();

  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 16;
  const totalPages = Math.ceil(allProducts.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;

  const displayedProducts = allProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  return (
    <section className="w-full bg-white px-5 py-12 md:px-10 lg:px-20">
      <div className="mx-auto max-w-310">

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayedProducts.map((product, index) => (
            <ProductCard
              key={`${product.id}-${index}`}
              product={product}
            />
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-16 flex items-center justify-center gap-4">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <button
                key={page}
                onClick={() => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`flex h-12 w-12 items-center justify-center rounded-md text-sm transition ${
                  currentPage === page
                    ? "bg-[#B88E2F] text-white"
                    : "bg-[#F9F1E7] text-black hover:bg-[#B88E2F] hover:text-white"
                }`}
              >
                {page}
              </button>
            )
          )}

          {currentPage < totalPages && (
            <button
              onClick={() => {
                setCurrentPage((previous) => previous + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="rounded-md bg-[#F9F1E7] px-6 py-3 text-sm text-black transition hover:bg-[#B88E2F] hover:text-white"
            >
              Next
            </button>
          )}
        </div>

      </div>
    </section>
  );
}
