
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  Mountain,
  Trophy,
  BadgeCheck,
  PackageCheck,
  Headset,
} from "lucide-react";

import { useShop } from "../../context/useShop";

function CartPage() {
  const {
    cartItems,
    addToCart,
    decreaseQuantity,
    removeFromCart,
  } = useShop();

  const cartSubtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="w-full bg-white">

      {/* CART BANNER */}
      <section
        className="relative flex min-h-70 items-center justify-center bg-cover bg-center px-5 text-center sm:min-h-79"
        style={{
          backgroundImage: "url('/Image/hero.png')",
        }}
      >
        <div className="absolute inset-0 bg-white/55" />

        <div className="relative z-10 flex flex-col items-center">
          <Mountain
            size={38}
            strokeWidth={1.8}
            className="mb-2 text-[#B88E2F]"
          />

          <h1 className="text-4xl font-semibold text-black sm:text-5xl">
            Cart
          </h1>

          <div className="mt-3 flex items-center gap-3 text-sm">
            <Link to="/" className="font-medium hover:text-[#B88E2F]">
              Home
            </Link>

            <span>›</span>

            <span className="text-gray-600">Cart</span>
          </div>
        </div>
      </section>

      {/* CART CONTENT */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">

        {cartItems.length === 0 ? (

          /* EMPTY CART */
          <div className="flex min-h-87.5flex-col items-center justify-center text-center">
            <ShoppingCart
              size={55}
              strokeWidth={1.2}
              className="mb-5 text-gray-300"
            />

            <h2 className="text-2xl font-semibold">
              Your cart is empty
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              You haven't added any products yet.
            </p>

            <Link
              to="/project"
              className="mt-7 bg-[#B88E2F] px-8 py-3 text-sm text-white transition hover:bg-[#9d7624]"
            >
              Continue Shopping
            </Link>
          </div>

        ) : (

          /* CART WITH PRODUCTS */
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-3">

            {/* PRODUCT LIST */}
            <div className="lg:col-span-2">

              <div className="hidden grid-cols-5 gap-4 bg-[#F9F1E7] px-5 py-5 text-sm font-semibold sm:grid">
                <span className="col-span-2">Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Subtotal</span>
              </div>

              {cartItems.map((item) => (

                <div
                  key={item.id}
                  className="grid grid-cols-2 items-center gap-4 border-b border-gray-200 px-2 py-7 sm:grid-cols-5 sm:px-5"
                >

                  {/* PRODUCT */}
                  <div className="col-span-2 flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 rounded-lg bg-[#F9F1E7] object-cover sm:h-24 sm:w-24"
                    />

                    <div>
                      <h3 className="font-medium text-gray-800">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500 sm:hidden">
                        ₦{item.price.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* PRICE */}
                  <p className="hidden text-sm text-gray-500 sm:block">
                    ₦{item.price.toLocaleString()}
                  </p>

                  {/* QUANTITY */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(item.id)}
                      disabled={item.quantity <= 1}
                      className="flex h-8 w-8 items-center justify-center rounded border border-gray-300 transition hover:bg-[#F9F1E7] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus size={13} />
                    </button>

                    <span className="min-w-6 text-center text-sm">
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => addToCart(item)}
                      className="flex h-8 w-8 items-center justify-center rounded border border-gray-300 transition hover:bg-[#F9F1E7]"
                    >
                      <Plus size={13} />
                    </button>
                  </div>

                  {/* SUBTOTAL AND DELETE */}
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-gray-800">
                      ₦{(item.price * item.quantity).toLocaleString()}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#B88E2F] transition hover:text-red-600"
                    >
                      <Trash2 size={19} />
                    </button>
                  </div>

                </div>

              ))}

            </div>

            {/* CART TOTALS */}
            <div className="h-fit bg-[#F9F1E7] p-7 sm:p-10">

              <h2 className="mb-8 text-center text-2xl font-semibold">
                Cart Totals
              </h2>

              <div className="mb-6 flex items-center justify-between gap-3">
                <span className="text-sm font-medium">
                  Subtotal
                </span>

                <span className="text-sm text-gray-500">
                  ₦{cartSubtotal.toLocaleString()}
                </span>
              </div>

              <div className="mb-8 flex items-center justify-between gap-3">
                <span className="text-sm font-medium">
                  Total
                </span>

                <span className="font-semibold text-[#B88E2F]">
                  ₦{cartSubtotal.toLocaleString()}
                </span>
              </div>

              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed rounded-lg border border-black px-5 py-3 text-sm opacity-60"
              >
                Checkout coming soon
              </button>

            </div>

          </div>

        )}

      </section>

      {/* BENEFITS SECTION */}
      <section className="w-full bg-[#F9F1E7] px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* HIGH QUALITY */}
          <div className="flex items-center gap-4">
            <Trophy size={48} strokeWidth={1.8} className="shrink-0 text-[#292929]" />

            <div>
              <h3 className="text-lg font-semibold text-[#292929]">
                High Quality
              </h3>
              <p className="text-sm text-gray-500">
                crafted from top materials
              </p>
            </div>
          </div>

          {/* WARRANTY */}
          <div className="flex items-center gap-4">
            <BadgeCheck size={48} strokeWidth={1.8} className="shrink-0 text-[#292929]" />

            <div>
              <h3 className="text-lg font-semibold text-[#292929]">
                Warranty Protection
              </h3>
              <p className="text-sm text-gray-500">
                Over 2 years
              </p>
            </div>
          </div>

          {/* FREE SHIPPING */}
          <div className="flex items-center gap-4">
            <PackageCheck size={48} strokeWidth={1.8} className="shrink-0 text-[#292929]" />

            <div>
              <h3 className="text-lg font-semibold text-[#292929]">
                Free Shipping
              </h3>
              <p className="text-sm text-gray-500">
                Order over 150 $
              </p>
            </div>
          </div>

          {/* SUPPORT */}
          <div className="flex items-center gap-4">
            <Headset size={48} strokeWidth={1.8} className="shrink-0 text-[#292929]" />

            <div>
              <h3 className="text-lg font-semibold text-[#292929]">
                24 / 7 Support
              </h3>
              <p className="text-sm text-gray-500">
                Dedicated support
              </p>
            </div>
          </div>

        </div>
      </section>


    </div>
  );
}

export default CartPage;
