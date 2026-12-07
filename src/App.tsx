import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Product from "./pages/Product";

import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";

import Mainlayout from "./layout/Mainlayout";

import ShopProvider from "./context/ShopProvider";
import Checkout from "./pages/Checkout";
import ProductDetails from "./components/OurProduct/ProductDetails";
function App() {
  return (
    <BrowserRouter>
      <ShopProvider>
        <Routes>
          {/* PAGES WITH NAVBAR */}
          <Route element={<Mainlayout />}>
            <Route path="/" element={<Index />} />

            <Route path="/about" element={<About />} />

            <Route path="/contact" element={<Contact />} />

            <Route path="/project" element={<Product />} />
            <Route path="/product/:id" element={<ProductDetails />} />

            <Route path="/cart" element={<Cart />} />

            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/checkout" element={<Checkout />} />
          </Route>

          {/* PAGES WITHOUT NAVBAR CAN GO HERE */}
        </Routes>
      </ShopProvider>
    </BrowserRouter>
  );
}

export default App;
