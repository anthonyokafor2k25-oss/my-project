
import { useNavigate } from "react-router-dom";

import {
  ShoppingCart,
  Share2,
  ArrowLeftRight,
  Heart,
} from "lucide-react";

import { useContext } from "react";

import {
  ShopContext,
  type Product,
} from "../../context/ShopContext";

interface ProductCardProps {
  product: Product;
}

const formatPrice = (price: number) =>
  `Rp ${new Intl.NumberFormat("id-ID").format(price)}`;

export default function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();
  const shop = useContext(ShopContext);

  if (!shop) {
    throw new Error("ProductCard must be inside ShopProvider");
  }

  const {
    addToCart,
    toggleFavorite,
    isFavorite,
    toggleCompare,
    isCompared,
  } = shop;

  const favorite = isFavorite(product.id);
  const compared = isCompared(product.id);

  const handleShare = async () => {
    const shareUrl =
      `${window.location.origin}/shop?product=${product.id}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name,
          text: `Check out ${product.name}!`,
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        window.alert("Product link copied!");
      }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        window.alert("Unable to share this product.");
      }
    }
  };

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="group relative cursor-pointer overflow-hidden bg-[#F4F5F7]"
    >
      {/* Product Image */}
      <div className="relative aspect-205/216 overflow-hidden">

        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full text-xs font-medium text-white ${
              product.badge === "New"
                ? "bg-[#2EC1AC]"
                : "bg-[#E97171]"
            }`}
          >
            {product.badge}
          </span>
        )}
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-[#3A3A3A]/75 opacity-0 transition-opacity duration-300 group-hover:opacity-100">

        {/* Add to Cart */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
          className="flex items-center justify-center gap-2 bg-white px-7 py-3 text-sm font-bold text-[#B88E2F] transition hover:bg-[#B88E2F] hover:text-white"
        >
          <ShoppingCart size={17} />
          Add to cart
        </button>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-white">

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleShare();
            }}
            className="flex items-center gap-1 hover:text-[#B88E2F]"
          >
            <Share2 size={15} />
            Share
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleCompare(product);
            }}
            className={`flex items-center gap-1 ${
              compared ? "text-[#B88E2F]" : "hover:text-[#B88E2F]"
            }`}
          >
            <ArrowLeftRight size={15} />
            {compared ? "Compared" : "Compare"}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(product);
            }}
            className={`flex items-center gap-1 ${
              favorite ? "text-[#E97171]" : "hover:text-[#E97171]"
            }`}
          >
            <Heart
              size={15}
              fill={favorite ? "currentColor" : "none"}
            />
            {favorite ? "Liked" : "Like"}
          </button>

        </div>
      </div>

      {/* Product Details */}
      <div className="p-4">

        <h3 className="text-lg font-bold text-[#3A3A3A]">
          {product.name}
        </h3>

        <p className="mt-1 text-sm text-[#898989]">
          {product.description}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-2">

          <span className="font-bold text-[#3A3A3A]">
            {formatPrice(product.price)}
          </span>

          {product.originalPrice && (
            <span className="text-xs text-[#B0B0B0] line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}

        </div>
      </div>
    </div>
  );
}
