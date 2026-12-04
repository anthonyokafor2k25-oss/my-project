
import { useShop } from "../../context/useShop";

function CartPage() {
  const {
    cartItems,
    removeFromCart,
    decreaseQuantity,
    addToCart,
  } = useShop();

  const cartSubtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <section className="w-full bg-white px-5 py-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        <h1 className="mb-10 text-3xl font-semibold">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <p className="py-16 text-center text-gray-500">
            Your cart is empty.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">

            {/* Cart Items */}
            <div className="lg:col-span-2">

              <div className="hidden grid-cols-5 gap-4 bg-[#F9F1E7] px-5 py-4 text-sm font-semibold sm:grid">
                <span className="col-span-2">Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Subtotal</span>
              </div>

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-2 items-center gap-4 border-b border-gray-200 px-2 py-6 sm:grid-cols-5 sm:px-5"
                >

                  {/* Product */}
                  <div className="col-span-2 flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 rounded-md bg-[#F9F1E7] object-cover"
                    />

                    <div>
                      <p className="font-medium">
                        {item.name}
                      </p>
                      <p className="text-sm text-gray-500 sm:hidden">
                        ₦{item.price.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Price */}
                  <p className="hidden text-sm text-gray-500 sm:block">
                    ₦{item.price.toLocaleString()}
                  </p>

                  {/* Quantity */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="flex h-8 w-8 items-center justify-center rounded border border-gray-300"
                    >
                      -
                    </button>

                    <span className="min-w-6 text-center">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => addToCart(item)}
                      className="flex h-8 w-8 items-center justify-center rounded border border-gray-300"
                    >
                      +
                    </button>
                  </div>

                  {/* Subtotal and Delete */}
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium">
                      ₦{(item.price * item.quantity).toLocaleString()}
                    </p>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-lg text-[#B88E2F] hover:text-red-600"
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>

                </div>
              ))}
            </div>

            {/* Cart Totals */}
            <div className="h-fit bg-[#F9F1E7] p-8">
              <h2 className="mb-8 text-2xl font-semibold">
                Cart Totals
              </h2>

              <div className="mb-5 flex justify-between">
                <span className="font-medium">Subtotal</span>
                <span className="text-gray-500">
                  ₦{cartSubtotal.toLocaleString()}
                </span>
              </div>

              <div className="mb-8 flex justify-between">
                <span className="font-medium">Total</span>
                <span className="font-semibold text-[#B88E2F]">
                  ₦{cartSubtotal.toLocaleString()}
                </span>
              </div>

              <button className="w-full rounded border border-black px-5 py-3 transition hover:bg-black hover:text-white">
                Check Out
              </button>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}

export default CartPage;
