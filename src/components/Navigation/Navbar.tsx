
import { useState } from "react";

import {
  UserRound,
  Search,
  Heart,
  ShoppingCart,
  Menu,
  X,
} from "lucide-react";

import { Link } from "react-router-dom";

import Logo from "./Logo";
import NavLink from "./NavLink";

// import { ShopContext } from "../../Context/ShopContext";
import { useShop } from "../../context/useShop";

const navigation = [
  { name: "Home", path: "/" },
  { name: "Project", path: "/project" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { cartCount, favoriteCount } = useShop();

  const closeMenu = () => {
    setIsMenuOpen(false);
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
            <UserRound
              size={20}
              strokeWidth={1.8}
            />
          </Link>

          {/* SEARCH */}
          <Link
            to="/search"
            aria-label="Search"
            className="transition-transform hover:scale-110"
          >
            <Search
              size={21}
              strokeWidth={1.8}
            />
          </Link>

          {/* FAVOURITES */}
          <Link
            to="/wishlist"
            aria-label={`Favourites: ${favoriteCount}`}
            className="relative hidden transition-transform hover:scale-110 sm:block"
          >
            <Heart
              size={21}
              strokeWidth={1.8}
            />

            {favoriteCount > 0 && (
              <span className="absolute -right-2.5 -top-2.5 flex h-4.25 min-w-4.25 items-center justify-center rounded-full bg-[#B88E2F] px-1 text-[10px] font-semibold text-white">
                {favoriteCount > 99 ? "99+" : favoriteCount}
              </span>
            )}
          </Link>

          {/* SHOPPING CART */}
          <Link
            to="/cart"
            aria-label={`Shopping cart: ${cartCount}`}
            className="relative transition-transform hover:scale-110"
          >
            <ShoppingCart
              size={21}
              strokeWidth={1.8}
            />

            {cartCount > 0 && (
              <span className="absolute -right-2.5 -top-2.5 flex h-4.25 min-w-4.25 items-center justify-center rounded-full bg-[#B88E2F] px-1 text-[10px] font-semibold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {/* MOBILE MENU TOGGLE */}
          <button
            type="button"
            onClick={() =>
              setIsMenuOpen((prev) => !prev)
            }
            aria-label={
              isMenuOpen ? "Close menu" : "Open menu"
            }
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

    </header>
  );
}

export default Navbar;
