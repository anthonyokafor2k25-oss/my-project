
import { useState, useEffect } from "react";

import {
  UserRound,
  Search,
  Heart,
  ShoppingCart,
  Menu,
  X,
  Trash2,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import Logo from "./Logo";
import NavLink from "./NavLink";

import { useShop } from "../../context/useShop";

const navigation = [
  { name: "Home", path: "/" },
  { name: "Project", path: "/project" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const navigate = useNavigate();

  const {
    cartItems,
    cartCount,
    favoriteCount,
    removeFromCart,
  } = useShop();

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  // Close cart sidebar with Escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCart();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Calculate cart subtotal
  const cartSubtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Navigate and close sidebar
  const handleCartNavigation = (path: string) => {
    closeCart();
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white">

      <nav className="mx-auto flex min-h-18.75 max-w-360 items-center justify-between px-5 md:px-10 lg:px-12">

        {/* LOGO */}
        <Logo />

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-10 lg:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* RIGHT SIDE ICONS */}
        <div className="flex items-center gap-4 sm:gap-6">

          {/* ACCOUNT */}
          <Link
            to="/account"
            aria-label="My account"
            className="hidden transition-transform hover:scale-110 sm:block"
          >
            <UserRound size={20} strokeWidth={1.8} />
          </Link>

          {/* SEARCH */}
          <Link
            to="/search"
            aria-label="Search"
            className="transition-transform hover:scale-110"
          >
            <Search size={21} strokeWidth={1.8} />
          </Link>

          {/* FAVOURITES */}
          <Link
            to="/wishlist"
            aria-label={`Favourites: ${favoriteCount}`}
            className="relative hidden transition-transform hover:scale-110 sm:block"
          >
            <Heart size={21} strokeWidth={1.8} />

            {favoriteCount > 0 && (
              <span className="absolute -right-2.5 -top-2.5 flex h-4.25 min-w-4.25 items-center justify-center rounded-full bg-[#B88E2F] px-1 text-[10px] font-semibold text-white">
                {favoriteCount > 99 ? "99+" : favoriteCount}
              </span>
            )}
          </Link>

          {/* SHOPPING CART ICON */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open shopping cart: ${cartCount} items`}
            aria-expanded={isCartOpen}
            className="relative transition-transform hover:scale-110"
          >
            <ShoppingCart size={21} strokeWidth={1.8} />

            {cartCount > 0 && (
              <span className="absolute -right-2.5 -top-2.5 flex h-4.25 min-w-4.25 items-center justify-center rounded-full bg-[#B88E2F] px-1 text-[10px] font-semibold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </button>

          {/* MOBILE MENU TOGGLE */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="ml-1 lg:hidden"
          >
            {isMenuOpen ? (
              <X size={24} strokeWidth={1.8} />
            ) : (
              <Menu size={24} strokeWidth={1.8} />
            )}
          </button>

        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      <div
        className={`overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 lg:hidden ${
          isMenuOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="flex flex-col gap-6 px-6 py-6">

          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={closeMenu}
            >
              {item.name}
            </NavLink>
          ))}

          {/* MOBILE ACCOUNT AND FAVOURITES */}
          <div className="flex items-center gap-7 border-t border-gray-100 pt-5 sm:hidden">

            <Link
              to="/account"
              onClick={closeMenu}
              aria-label="My account"
            >
              <UserRound size={21} />
            </Link>

            <Link
              to="/wishlist"
              onClick={closeMenu}
              aria-label={`Favourites: ${favoriteCount}`}
              className="relative"
            >
              <Heart size={21} />

              {favoriteCount > 0 && (
                <span className="absolute -right-2.5 -top-2.5 flex h-4.25 min-w-4.25 items-center justify-center rounded-full bg-[#B88E2F] px-1 text-[10px] text-white">
                  {favoriteCount > 99 ? "99+" : favoriteCount}
                </span>
              )}
            </Link>

          </div>
        </div>
      </div>

      {/* ================================== */}
      {/* SHOPPING CART SIDEBAR */}
      {/* ================================== */}

      {isCartOpen && (
        <div className="fixed inset-0 z-100">

          {/* DARK OVERLAY */}
          <button
            type="button"
            aria-label="Close shopping cart"
            onClick={closeCart}
            className="absolute inset-0 h-full w-full cursor-default bg-black/40"
          />

          {/* SIDEBAR */}
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Cart"
            className="absolute right-0 top-0 flex h-full w-full max-w-105 flex-col bg-white shadow-2xl animate-in slide-in-from-right duration-300"
          >

            {/* SIDEBAR HEADER */}
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-6">

              <h2 className="text-xl font-semibold">
                Shopping Cart
              </h2>

              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="text-gray-400 transition hover:text-black"
              >
                <X size={21} />
              </button>

            </div>

            {/* CART PRODUCTS */}
            <div className="flex-1 overflow-y-auto px-6 py-6">

              {cartItems.length === 0 ? (

                <div className="flex h-full flex-col items-center justify-center text-center">

                  <ShoppingCart
                    size={45}
                    className="mb-4 text-gray-300"
                    strokeWidth={1.3}
                  />

                  <h3 className="text-lg font-medium">
                    Your cart is empty
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Looks like you haven't added anything yet.
                  </p>

                </div>

              ) : (

                <div className="flex flex-col gap-6">

                  {cartItems.map((item) => (

                    <div
                      key={item.id}
                      className="flex items-center gap-4"
                    >

                      {/* PRODUCT IMAGE */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 shrink-0 rounded-lg bg-[#F9F1E7] object-cover"
                      />

                      {/* PRODUCT DETAILS */}
                      <div className="min-w-0 flex-1">

                        <h3 className="truncate text-sm font-medium text-gray-900">
                          {item.name}
                        </h3>

                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">

                          <span>{item.quantity}</span>

                          <span className="text-gray-400">×</span>

                          <span className="text-[#B88E2F]">
                            ₦{item.price.toLocaleString()}
                          </span>

                        </div>

                        <p className="mt-2 text-sm font-semibold">
                          ₦
                          {(item.price * item.quantity).toLocaleString()}
                        </p>

                      </div>

                      {/* DELETE BUTTON */}
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="shrink-0 rounded-full bg-gray-100 p-1.5 text-gray-500 transition hover:bg-red-100 hover:text-red-600"
                      >
                        <Trash2 size={15} />
                      </button>

                    </div>

                  ))}

                </div>

              )}

            </div>

            {/* SIDEBAR FOOTER */}
            <div className="shrink-0 border-t border-gray-200">

              {/* SUBTOTAL */}
              <div className="flex items-center justify-between px-6 py-6">

                <span className="text-sm font-medium">
                  Subtotal
                </span>

                <span className="text-sm font-semibold text-[#B88E2F]">
                  ₦{cartSubtotal.toLocaleString()}
                </span>

              </div>

              {/* BOTTOM BUTTONS */}
              <div className="grid grid-cols-3 gap-2 border-t border-gray-200 px-4 py-5">

                {/* CART */}
                <button
                  type="button"
                  onClick={() => handleCartNavigation("/cart")}
                  className="rounded-full border border-black px-2 py-2 text-xs transition hover:bg-black hover:text-white sm:text-sm"
                >
                  Cart
                </button>

                {/* CHECKOUT */}
                <button
                  type="button"
                  onClick={() => handleCartNavigation("/checkout")}
                  className="rounded-full border border-black px-2 py-2 text-xs transition hover:bg-black hover:text-white sm:text-sm"
                >
                  Checkout
                </button>

                {/* COMPARISON */}
                <button
                  type="button"
                  onClick={() => handleCartNavigation("/comparison")}
                  className="rounded-full border border-black px-2 py-2 text-xs transition hover:bg-black hover:text-white sm:text-sm"
                >
                  Comparison
                </button>

              </div>

            </div>

          </aside>
        </div>
      )}

    </header>
  );
}

export default Navbar;
