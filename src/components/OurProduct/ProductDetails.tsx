
import { useEffect, useState } from "react";
import {
  ChevronRight,
  Minus,
  Plus,
  Star,
  ArrowLeftRight,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import products from "./Product";
import { useShop } from "../../context/useShop";

const formatPrice = (price: number) =>
  `₦${new Intl.NumberFormat("en-NG").format(price)}`;

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    addToCart,
    toggleCompare,
    isCompared,
  } = useShop();

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("Description");

  const product = products.find((item) => item.id === Number(id));

  useEffect(() => {
    setQuantity(1);
  }, [id]);

  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 px-5 text-center">
        <h1 className="text-3xl font-semibold text-[#3A3A3A]">
          Product not found
        </h1>

        <p className="text-sm text-gray-500">
          Sorry, we couldn't find the product you're looking for.
        </p>

        <button
          onClick={() => navigate("/project")}
          className="rounded-md bg-[#B88E2F] px-8 py-3 text-sm font-medium text-white transition hover:bg-[#9F7825]"
        >
          Back to shop
        </button>
      </div>
    );
  }

  const compared = isCompared(product.id);

  const relatedProducts = products
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let index = 0; index < quantity; index += 1) {
      addToCart(product);
    }
  };

  const handleCompare = () => {
    if (!compared) {
      toggleCompare(product);
    }

    navigate("/compare");
  };

  return (
    <div className="w-full bg-white">

      {/* BREADCRUMB */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-[#eee] bg-[#F9F1E7] px-5 py-5 md:px-12"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 text-sm">
          <Link
            to="/"
            className="text-gray-500 transition hover:text-[#B88E2F]"
          >
            Home
          </Link>

          <ChevronRight size={14} className="text-gray-400" />

          <Link
            to="/project"
            className="text-gray-500 transition hover:text-[#B88E2F]"
          >
            Shop
          </Link>

          <ChevronRight size={14} className="text-gray-400" />

          <span className="border-l border-gray-300 pl-4 font-medium text-[#3A3A3A]">
            {product.name}
          </span>
        </div>
      </nav>

      {/* PRODUCT DETAILS */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:px-12 lg:grid-cols-2 lg:gap-16 lg:py-16">

        {/* PRODUCT IMAGE */}
        <div className="grid h-fit grid-cols-[65px_1fr] gap-4 sm:grid-cols-[85px_1fr] sm:gap-5">

          <div className="flex flex-col gap-4">
            {[1, 2, 3, 4].map((thumb) => (
              <div
                key={thumb}
                className="aspect-square overflow-hidden rounded-lg border border-[#E8DDCE] bg-[#F9F1E7] p-2"
              >
                <img
                  src={product.image}
                  alt={`${product.name} thumbnail ${thumb}`}
                  className="h-full w-full rounded-md object-contain"
                />
              </div>
            ))}
          </div>

          <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-[#E8DDCE] bg-[#F9F1E7] p-3 sm:p-4">
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-[#E8DDCE] bg-white p-3 sm:p-5">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain transition duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* PRODUCT INFORMATION */}
        <div className="flex flex-col">

          <h1 className="text-3xl font-semibold tracking-tight text-[#3A3A3A] sm:text-4xl lg:text-[42px]">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <p className="text-2xl font-medium text-[#9F9F9F]">
              {formatPrice(product.price)}
            </p>

            {product.originalPrice && (
              <span className="text-base text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* RATINGS */}
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1 text-[#FFC700]">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={17}
                  fill="currentColor"
                  strokeWidth={1}
                />
              ))}
            </div>

            <span className="border-l border-gray-300 pl-4 text-xs text-gray-400">
              5 Customer Reviews
            </span>
          </div>

          <p className="mt-6 max-w-lg text-sm leading-7 text-[#666]">
            Setting the bar as one of the loudest speakers in its class, the{" "}
            {product.name} is a stylish addition to your home. Made for comfort
            and designed to complement modern living spaces.
          </p>

          {/* SIZE */}
          <div className="mt-7">
            <p className="mb-3 text-sm font-medium text-gray-500">Size</p>

            <div className="flex gap-3">
              {["L", "XL", "XS"].map((size, index) => (
                <button
                  key={size}
                  type="button"
                  className={`grid h-10 w-10 place-items-center rounded-md text-xs font-medium transition ${
                    index === 0
                      ? "bg-[#B88E2F] text-white"
                      : "bg-[#F9F1E7] text-[#3A3A3A] hover:bg-[#eee1cb]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* COLOR */}
          <div className="mt-7">
            <p className="mb-3 text-sm font-medium text-gray-500">Color</p>

            <div className="flex gap-4">
              {["#816DFA", "#000000", "#B88E2F"].map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={`Choose color ${color}`}
                  className="h-8 w-8 rounded-full border-2 border-white shadow-sm ring-1 ring-gray-200 transition hover:scale-110"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* QUANTITY AND ACTIONS */}
          <div className="mt-9 flex flex-wrap items-center gap-3">

            <div className="flex h-12 items-center rounded-lg border border-gray-300">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() =>
                  setQuantity((value) => Math.max(1, value - 1))
                }
                className="grid h-full w-10 place-items-center text-gray-600 transition hover:text-[#B88E2F]"
              >
                <Minus size={15} />
              </button>

              <span className="w-8 text-center text-sm font-medium">
                {quantity}
              </span>

              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((value) => value + 1)}
                className="grid h-full w-10 place-items-center text-gray-600 transition hover:text-[#B88E2F]"
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="h-12 rounded-lg border border-[#3A3A3A] px-7 text-sm font-medium text-[#3A3A3A] transition hover:bg-[#3A3A3A] hover:text-white sm:px-9"
            >
              Add To Cart
            </button>

            {/* COMPARE */}
            <button
              type="button"
              onClick={handleCompare}
              className={`flex h-12 items-center justify-center gap-2 rounded-lg border px-5 text-sm font-medium transition ${
                compared
                  ? "border-[#B88E2F] bg-[#B88E2F]/10 text-[#B88E2F]"
                  : "border-gray-300 text-[#3A3A3A] hover:border-[#B88E2F] hover:text-[#B88E2F]"
              }`}
            >
              <ArrowLeftRight size={17} />
              Compare
            </button>
          </div>

          {/* PRODUCT META */}
          <div className="mt-10 border-t border-gray-200 pt-6 text-sm text-gray-400">
            <div className="grid grid-cols-[75px_1fr] gap-x-3 gap-y-3">
              <span>SKU</span>
              <span>: SS001</span>

              <span>Category</span>
              <span>: Sofas</span>

              <span>Tags</span>
              <span>: Sofa, Chair, Home, Shop</span>

              <span>Share</span>
              <span className="flex items-center gap-3 text-[#3A3A3A]">
                :
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[#3A3A3A] text-xs font-bold text-white">
                  f
                </span>

                <span className="grid h-6 w-6 place-items-center rounded-sm bg-[#3A3A3A] text-[10px] font-bold text-white">
                  in
                </span>

                <span className="grid h-6 w-6 place-items-center rounded-full bg-[#3A3A3A] text-xs font-bold text-white">
                  t
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT TABS */}
      <section className="border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-12">

          <div className="flex flex-wrap justify-center gap-6 border-b border-gray-100 pb-5 sm:gap-12">
            {["Description", "Additional Information", "Reviews [5]"].map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative pb-2 text-sm transition sm:text-base ${
                    activeTab === tab
                      ? "font-semibold text-[#3A3A3A] after:absolute after:bottom-[-21px] after:left-0 after:h-[2px] after:w-full after:bg-[#B88E2F]"
                      : "text-gray-400 hover:text-[#3A3A3A]"
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>

          {activeTab === "Description" && (
            <div className="mx-auto mt-9 max-w-5xl text-sm leading-7 text-gray-500">
              <p>
                Embodying a unique and timeless design, the {product.name}{" "}
                brings a beautiful balance of style and comfort to your home.
                Its carefully selected materials and clean profile make it a
                perfect addition to modern living spaces.
              </p>

              <p className="mt-5">
                Designed for everyday comfort, it makes a lasting statement
                while remaining easy to live with. Whether placed in a living
                room, lounge or social space, it adds character to your
                surroundings.
              </p>
            </div>
          )}

          {activeTab === "Additional Information" && (
            <div className="mx-auto mt-9 max-w-5xl text-sm leading-7 text-gray-500">
              <p>
                Made with quality materials and designed to complement modern
                homes.
              </p>
            </div>
          )}

          {activeTab === "Reviews [5]" && (
            <div className="mt-9 text-center">
              <div className="flex justify-center gap-1 text-[#FFC700]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    fill="currentColor"
                    strokeWidth={1}
                  />
                ))}
              </div>

              <p className="mt-3 text-sm text-gray-500">
                Rated 5 out of 5 by our customers.
              </p>
            </div>
          )}

          {/* PRODUCT IMAGES */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="flex aspect-[16/9] items-center justify-center overflow-hidden rounded-xl border border-[#E8DDCE] bg-[#F9F1E7] p-3 sm:p-4"
              >
                <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-[#E8DDCE] bg-white p-3 sm:p-5">
                  <img
                    src={product.image}
                    alt={`${product.name} view ${item}`}
                    className="h-full w-full object-contain transition duration-500 hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      <section className="border-t border-gray-200 px-5 py-16 md:px-12">

        <h2 className="text-center text-3xl font-semibold text-[#3A3A3A]">
          Related Products
        </h2>

        <p className="mt-3 text-center text-sm text-gray-400">
          You might also like these products
        </p>

        <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(`/product/${item.id}`)}
              className="group overflow-hidden rounded-lg bg-[#F4F5F7] text-left transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[285/301] overflow-hidden border-b border-[#E8DDCE] bg-[#F9F1E7] p-3">

                {item.badge && (
                  <span
                    className={`absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full text-xs text-white ${
                      item.badge === "New"
                        ? "bg-[#2EC1AC]"
                        : "bg-[#E97171]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}

                <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-md border border-[#E8DDCE] bg-white p-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-[#3A3A3A]">
                  {item.name}
                </h3>

                <p className="mt-2 text-xs leading-5 text-gray-500">
                  {item.description}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-[#3A3A3A]">
                    {formatPrice(item.price)}
                  </span>

                  {item.originalPrice && (
                    <span className="text-xs text-gray-400 line-through">
                      {formatPrice(item.originalPrice)}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => navigate("/project")}
            className="border border-[#B88E2F] px-12 py-3 text-sm font-medium text-[#B88E2F] transition hover:bg-[#B88E2F] hover:text-white"
          >
            Show More
          </button>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#F9F1E7] px-5 py-12 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

          <div className="flex items-center gap-4">
            <Star size={38} strokeWidth={1.5} className="text-[#3A3A3A]" />
            <div>
              <h3 className="font-semibold text-[#3A3A3A]">High Quality</h3>
              <p className="mt-1 text-xs text-gray-500">
                Crafted from top materials
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ShieldCheck size={38} strokeWidth={1.5} className="text-[#3A3A3A]" />
            <div>
              <h3 className="font-semibold text-[#3A3A3A]">
                Warranty Protection
              </h3>
              <p className="mt-1 text-xs text-gray-500">Over 2 years</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Truck size={38} strokeWidth={1.5} className="text-[#3A3A3A]" />
            <div>
              <h3 className="font-semibold text-[#3A3A3A]">Free Shipping</h3>
              <p className="mt-1 text-xs text-gray-500">
                Order over ₦150,000
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <RotateCcw size={38} strokeWidth={1.5} className="text-[#3A3A3A]" />
            <div>
              <h3 className="font-semibold text-[#3A3A3A]">24 / 7 Support</h3>
              <p className="mt-1 text-xs text-gray-500">
                Dedicated support
              </p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
