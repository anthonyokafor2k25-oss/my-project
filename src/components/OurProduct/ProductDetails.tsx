import { useEffect, useState } from "react";
import { ChevronRight, Plus, Star, StarHalf } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import products from "./Product";
import ProductCard from "./ProductCard";
import { useShop } from "../../context/useShop";

const formatPrice = (price: number) =>
  `Rp ${new Intl.NumberFormat("id-ID").format(price)}`;

const SIZES = ["L", "XL", "XS"];
const COLORS = [
  { name: "Purple", value: "#816DFA" },
  { name: "Black", value: "#000000" },
  { name: "Gold", value: "#B88E2F" },
];
const TABS = ["Description", "Additional Information", "Reviews [5]"];

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 16.99 22 12c0-5.52-4.48-10-10-10z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M20.45 2H3.55C2.69 2 2 2.69 2 3.55v16.9C2 21.31 2.69 22 3.55 22h16.9c.86 0 1.55-.69 1.55-1.55V3.55C22 2.69 21.31 2 20.45 2zM8.34 19.04H5.37V9.5h2.97v9.54zM6.85 8.2a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44zm12.19 10.84h-2.96v-4.64c0-1.11-.02-2.53-1.54-2.53-1.55 0-1.78 1.21-1.78 2.45v4.72H9.8V9.5h2.84v1.3h.04c.4-.75 1.36-1.54 2.81-1.54 3 0 3.55 1.98 3.55 4.55v5.23z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path
        fill="#fff"
        d="M17.5 8.6c-.4.18-.83.3-1.28.35.46-.28.81-.71.98-1.23-.43.25-.9.43-1.41.53a2.22 2.22 0 0 0-3.78 2.02 6.3 6.3 0 0 1-4.57-2.32 2.22 2.22 0 0 0 .69 2.96c-.36-.01-.71-.11-1-.28v.03c0 1.07.76 1.97 1.78 2.17-.33.09-.67.1-1 .04a2.22 2.22 0 0 0 2.07 1.54A4.45 4.45 0 0 1 6.5 15.3a6.28 6.28 0 0 0 3.4 1c4.08 0 6.31-3.38 6.31-6.31v-.29c.43-.31.8-.7 1.1-1.14z"
      />
    </svg>
  );
}

// Keyed by id so every product starts with fresh state (quantity, size, image…).
export default function ProductDetailsPage() {
  const { id } = useParams();
  return <ProductDetails key={id} id={id} />;
}

function ProductDetails({ id }: { id?: string }) {
  const navigate = useNavigate();
  const { addToCart, toggleCompare, isCompared } = useShop();

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [selectedSize, setSelectedSize] = useState(SIZES[0]);
  const [selectedColor, setSelectedColor] = useState(COLORS[0].value);
  const [activeThumb, setActiveThumb] = useState(0);
  const [showAllRelated, setShowAllRelated] = useState(false);

  const product = products.find((item) => item.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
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
  const otherProducts = products.filter((item) => item.id !== product.id);
  const relatedProducts = showAllRelated
    ? otherProducts
    : otherProducts.slice(0, 4);
  const thumbnails = product.images?.length ? product.images : [product.image];

  const handleAddToCart = () => {
    for (let index = 0; index < quantity; index += 1) {
      addToCart(product);
    }
  };

  return (
    <div className="w-full bg-white">
      {/* BREADCRUMB */}
      <nav aria-label="Breadcrumb" className="bg-[#F9F1E7] px-5 md:px-[100px]">
        <div className="flex h-[100px] items-center gap-3 text-base sm:gap-4">
          <Link to="/" className="text-[#9F9F9F] transition hover:text-[#B88E2F]">
            Home
          </Link>
          <ChevronRight size={20} className="text-black" />
          <Link to="/project" className="text-[#9F9F9F] transition hover:text-[#B88E2F]">
            Shop
          </Link>
          <ChevronRight size={20} className="text-black" />
          <span className="h-9 w-0.5 bg-[#9F9F9F]" aria-hidden="true" />
          <span className="text-black">{product.name}</span>
        </div>
      </nav>

      {/* PRODUCT DETAILS */}
      <section className="grid gap-10 px-5 pt-9 pb-14 md:px-[100px] lg:grid-cols-[530px_1fr] lg:gap-[105px]">
        {/* GALLERY */}
        <div className="flex h-fit flex-col-reverse items-start gap-4 sm:flex-row sm:gap-8">
          <div className="flex gap-4 sm:flex-col sm:gap-8">
            {thumbnails.map((image, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveThumb(index)}
                aria-label={`Show image ${index + 1}`}
                className={`h-20 w-[76px] shrink-0 overflow-hidden rounded-[10px] bg-[#F9F1E7] transition ${
                  activeThumb === index ? "ring-2 ring-[#B88E2F]" : "opacity-80 hover:opacity-100"
                }`}
              >
                <img
                  src={image}
                  alt={`${product.name} thumbnail ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>

          <div className="aspect-[423/500] w-full shrink-0 overflow-hidden rounded-[10px] bg-[#F9F1E7] sm:w-[423px]">
            <img
              src={thumbnails[activeThumb]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* INFORMATION */}
        <div className="flex flex-col">
          <h1 className="text-[42px] leading-tight text-black">{product.name}</h1>

          <div className="mt-1 flex flex-wrap items-center gap-3">
            <p className="text-2xl font-medium text-[#9F9F9F]">
              {formatPrice(product.price)}
            </p>
            {product.originalPrice && (
              <span className="text-base text-[#B0B0B0] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center gap-[18px]">
            <div className="flex items-center gap-1.5 text-[#FFC700]">
              {[1, 2, 3, 4].map((star) => (
                <Star key={star} size={20} fill="currentColor" strokeWidth={0} />
              ))}
              <StarHalf size={20} fill="currentColor" strokeWidth={0} />
            </div>
            <span className="h-[30px] w-px bg-[#9F9F9F]" aria-hidden="true" />
            <span className="text-[13px] text-[#9F9F9F]">5 Customer Review</span>
          </div>

          <p className="mt-4 max-w-[424px] text-[13px] leading-normal text-black">
            Setting the bar as one of the loudest speakers in its class, the
            Kilburn is a compact, stout-hearted hero with a well-balanced audio
            which boasts a clear midrange and extended highs for a sound.
          </p>

          {/* SIZE */}
          <div className="mt-6">
            <p className="text-sm text-[#9F9F9F]">
              Size: <span className="text-black">{selectedSize}</span>
            </p>
            <div className="mt-3 flex gap-4">
              {SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={selectedSize === size}
                  className={`grid h-[30px] w-[30px] place-items-center rounded-[5px] text-[13px] transition ${
                    selectedSize === size
                      ? "bg-[#B88E2F] text-white"
                      : "bg-[#F9F1E7] text-black hover:bg-[#eee1cb]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* COLOR */}
          <div className="mt-[18px]">
            <p className="text-sm text-[#9F9F9F]">
              Color:{" "}
              <span className="text-black">
                {COLORS.find((color) => color.value === selectedColor)?.name}
              </span>
            </p>
            <div className="mt-3 flex gap-4">
              {COLORS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => setSelectedColor(color.value)}
                  aria-label={`Choose color ${color.name}`}
                  aria-pressed={selectedColor === color.value}
                  className={`h-[30px] w-[30px] rounded-full transition ${
                    selectedColor === color.value
                      ? "ring-2 ring-[#3A3A3A] ring-offset-2"
                      : "hover:scale-110"
                  }`}
                  style={{ backgroundColor: color.value }}
                />
              ))}
            </div>
          </div>

          {/* QUANTITY & ACTIONS */}
          <div className="mt-8 flex flex-wrap gap-3">
            <div className="flex h-16 w-[123px] items-center justify-between rounded-[10px] border border-[#9F9F9F] px-4">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                className="text-base text-black transition hover:text-[#B88E2F]"
              >
                -
              </button>
              <span className="text-base font-medium">{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((value) => value + 1)}
                className="text-base text-black transition hover:text-[#B88E2F]"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="h-16 w-[215px] rounded-[15px] border border-black text-xl text-black transition hover:bg-black hover:text-white"
            >
              Add To Cart
            </button>

            <button
              type="button"
              onClick={() => toggleCompare(product)}
              aria-pressed={compared}
              className={`flex h-16 w-[215px] items-center justify-center gap-2.5 rounded-[15px] border text-xl transition ${
                compared
                  ? "border-[#B88E2F] bg-[#B88E2F] text-white"
                  : "border-black text-black hover:bg-black hover:text-white"
              }`}
            >
              <Plus size={20} />
              {compared ? "Compared" : "Compare"}
            </button>
          </div>

          {/* META */}
          <div className="mt-[60px] border-t border-[#D9D9D9] pt-10 text-base text-[#9F9F9F]">
            <dl className="grid grid-cols-[90px_16px_1fr] gap-y-3">
              <dt>SKU</dt>
              <span>:</span>
              <dd>SS00{product.id}</dd>

              <dt>Category</dt>
              <span>:</span>
              <dd>Sofas</dd>

              <dt>Tags</dt>
              <span>:</span>
              <dd>Sofa, Chair, Home, Shop</dd>

              <dt>Share</dt>
              <span>:</span>
              <dd className="flex items-center gap-6 text-black">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Share on Facebook" className="hover:text-[#B88E2F]">
                  <FacebookIcon />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="Share on LinkedIn" className="hover:text-[#B88E2F]">
                  <LinkedinIcon />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Share on Twitter" className="hover:text-[#B88E2F]">
                  <TwitterIcon />
                </a>
              </dd>
            </dl>
          </div>
        </div>
      </section>

      {/* TABS */}
      <section className="border-t border-[#D9D9D9] px-5 pt-12 pb-16 md:px-[100px]">
        <div className="flex flex-wrap justify-center gap-x-[53px] gap-y-3">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`text-lg transition sm:text-2xl ${
                activeTab === tab
                  ? "font-medium text-black"
                  : "text-[#9F9F9F] hover:text-black"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mx-auto mt-9 max-w-[1026px] text-base leading-normal text-[#9F9F9F]">
          {activeTab === "Description" && (
            <>
              <p>
                Embodying the raw, wayward spirit of rock ‘n’ roll, the Kilburn
                portable active stereo speaker takes the unmistakable look and
                sound of Marshall, unplugs the chords, and takes the show on the
                road.
              </p>
              <p className="mt-7">
                Weighing in under 7 pounds, the Kilburn is a lightweight piece of
                vintage styled engineering. Setting the bar as one of the loudest
                speakers in its class, the Kilburn is a compact, stout-hearted
                hero with a well-balanced audio which boasts a clear midrange and
                extended highs for a sound that is both articulate and
                pronounced. The analogue knobs allow you to fine tune the
                controls to your personal preferences while the guitar-influenced
                leather strap enables easy and stylish travel.
              </p>
            </>
          )}

          {activeTab === "Additional Information" && (
            <p>
              Made with quality materials and designed to complement modern
              homes.
            </p>
          )}

          {activeTab === "Reviews [5]" && (
            <p className="text-center">Rated 4.5 out of 5 by our customers.</p>
          )}
        </div>

        <div className="mt-9 grid grid-cols-1 gap-[29px] md:grid-cols-2">
          {[1, 2].map((item) => (
            <div
              key={item}
              className="aspect-[605/348] overflow-hidden rounded-[10px] bg-[#F9F1E7]"
            >
              <img
                src={product.image}
                alt={`${product.name} view ${item}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      <section className="border-t border-[#D9D9D9] px-5 pt-14 pb-24 md:px-[100px]">
        <h2 className="text-center text-4xl font-medium text-black">
          Related Products
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>

        <div className="mt-11 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllRelated((value) => !value)}
            aria-expanded={showAllRelated}
            className="h-12 w-[245px] border border-[#B88E2F] text-base font-semibold text-[#B88E2F] transition hover:bg-[#B88E2F] hover:text-white"
          >
            {showAllRelated ? "Show Less" : "Show More"}
          </button>
        </div>
      </section>
    </div>
  );
}
