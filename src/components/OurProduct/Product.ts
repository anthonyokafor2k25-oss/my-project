
import type { Product } from "../../context/ShopContext";

const productList: Product[] = [
  {
    id: 1,
    name: "Syltherine",
    description: "Stylish cafe chair",
    price: 2500000,
    originalPrice: 3500000,
    image: "/Image/Syltherine.png",
    badge: "-30%",
  },
  {
    id: 2,
    name: "Leviosa",
    description: "Stylish cafe chair",
    price: 2500000,
    image: "/Image/Leviosa.png",
  },
  {
    id: 3,
    name: "Lolito",
    description: "Luxury big sofa",
    price: 7000000,
    originalPrice: 14000000,
    image: "/Image/Lolito.png",
    badge: "-50%",
  },
  {
    id: 4,
    name: "Respira",
    description: "Outdoor bar table and stool",
    price: 500000,
    image: "/Image/Respira.png",
    badge: "New",
  },
  {
    id: 5,
    name: "Grifo",
    description: "Night lamp",
    price: 1500000,
    image: "/Image/Grifo.png",
  },
  {
    id: 6,
    name: "Muggo",
    description: "Small mug",
    price: 150000,
    image: "/Image/Muggo.png",
    badge: "New",
  },
  {
    id: 7,
    name: "Pingky",
    description: "Cute bed set",
    price: 7000000,
    originalPrice: 14000000,
    image: "/Image/Pingky.png",
    badge: "-50%",
  },
  {
    id: 8,
    name: "Potty",
    description: "Minimalist flower pot",
    price: 500000,
    image: "/Image/Potty.png",
    badge: "New",
  },
];

// Extra gallery images shown as thumbnails on the product details page.
// Replace with real per-product photos when they are available.
const galleryExtras = [
  "/Image/living.png",
  "/Image/bedroom.png",
  "/Image/dining.png",
];

const products: Product[] = productList.map((product) => ({
  ...product,
  images: product.images ?? [product.image, ...galleryExtras],
}));

export default products;
