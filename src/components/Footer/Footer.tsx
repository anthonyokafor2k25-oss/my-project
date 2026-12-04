
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#D9D9D9] bg-white px-6 py-12 md:px-12 lg:px-20">
      <div className="mx-auto max-w-310">

        {/* Footer Columns */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr] lg:gap-16">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-black">
              Funiro.
            </h2>

            <p className="mt-12 max-w-71.25 text-sm leading-relaxed text-[#9F9F9F]">
              400 University Drive Suite 200 Coral Gables,
              <br />
              FL 33134 USA
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-10 text-base font-medium text-[#9F9F9F]">
              Links
            </h3>

            <ul className="space-y-10 text-sm font-medium text-black">
              <li><Link to="/" className="hover:text-[#B88E2F]">Home</Link></li>
              <li><Link to="/shop" className="hover:text-[#B88E2F]">Shop</Link></li>
              <li><Link to="/about" className="hover:text-[#B88E2F]">About</Link></li>
              <li><Link to="/contact" className="hover:text-[#B88E2F]">Contact</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="mb-10 text-base font-medium text-[#9F9F9F]">
              Help
            </h3>

            <ul className="space-y-10 text-sm font-medium text-black">
              <li>Payment Options</li>
              <li>Returns</li>
              <li>Privacy Policies</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-10 text-base font-medium text-[#9F9F9F]">
              Newsletter
            </h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Newsletter signup is not connected yet.");
              }}
              className="flex flex-wrap items-center gap-3"
            >
              <input
                type="email"
                required
                placeholder="Enter Your Email Address"
                className="min-w-0 flex-1 border-b border-black bg-transparent py-2 text-xs text-black outline-none placeholder:text-[#9F9F9F]"
              />

              <button
                type="submit"
                className="border-b border-black pb-2 text-xs font-semibold text-black transition hover:text-[#B88E2F]"
              >
                SUBSCRIBE
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 border-t border-[#D9D9D9] pt-8">
          <p className="text-sm text-black">
            2023 funiro. All rights reserved
          </p>
        </div>

      </div>
    </footer>
  );
}
