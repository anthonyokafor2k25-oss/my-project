
import ShopBanner from "../components/ProductPage/ShopBanner/ShopBanner";
import ProductToolBar from "../components/ProductPage/ProductToolBar/ProductToolBar";
import ProductListing from "../components/ProductPage/ProductListing/ProductListing";
import Benefits from "../components/ProductPage/Benefits/Benefits";

export default function Product() {
  return (
    <>
      <ShopBanner />
      <ProductToolBar />
      <ProductListing />
      <Benefits />
    </>
  );
}
