
import { SlidersHorizontal, Grid2X2, List } from "lucide-react";

export default function ProductToolBar() {
  return (
    <section className="w-full bg-[#F9F1E7] px-5 py-6 md:px-10 lg:px-20">
      <div className="mx-auto flex max-w-310 flex-wrap items-center justify-between gap-6">

        {/* Left Controls */}
        <div className="flex flex-wrap items-center gap-5">

          <button className="flex items-center gap-3 text-base text-black">
            <SlidersHorizontal size={20} />
            <span>Filter</span>
          </button>

          <button aria-label="Grid view" className="text-black">
            <Grid2X2 size={20} fill="currentColor" />
          </button>

          <button aria-label="List view" className="text-black">
            <List size={22} />
          </button>

          <div className="hidden h-8 border-l border-[#9F9F9F] sm:block" />

          <p className="text-sm text-black">
            Showing 1–16 of 32 results
          </p>

        </div>

        {/* Right Controls */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-5">

          <label htmlFor="show-count" className="text-base text-black">
            Show
          </label>

          <select
            id="show-count"
            defaultValue="16"
            className="h-12 w-14 border-none bg-white px-2 text-center text-sm text-[#9F9F9F] outline-none"
          >
            <option value="16">16</option>
            <option value="32">32</option>
          </select>

          <label htmlFor="sort-products" className="text-base text-black">
            Sort by
          </label>

          <select
            id="sort-products"
            defaultValue="Default"
            className="h-12 w-36 border-none bg-white px-4 text-sm text-[#9F9F9F] outline-none sm:w-44"
          >
            <option value="Default">Default</option>
            <option value="Price Low to High">Price Low to High</option>
            <option value="Price High to Low">Price High to Low</option>
            <option value="Name">Name</option>
          </select>

        </div>
      </div>
    </section>
  );
}