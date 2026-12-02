
import type { Product } from "../../context/ShopContext";

const products: Product[] = [
  {
    id: 1,
    name: "Syltherine",
    description: "Stylish cafe chair",
    price: 2500000,
    originalPrice: 3500000,
    image: "/images/products/syltherine.jpg",
    badge: "-30%",
  },
  {
    id: 2,
    name: "Leviosa",
    description: "Stylish cafe chair",
    price: 2500000,
    image: "/images/products/leviosa.jpg",
  },
  {
    id: 3,
    name: "Lolito",
    description: "Luxury big sofa",
    price: 7000000,
    originalPrice: 14000000,
    image: "/images/products/lolito.jpg",
    badge: "-50%",
  },
  {
    id: 4,
    name: "Respira",
    description: "Outdoor bar table and stool",
    price: 500000,
    image: "/images/products/respira.jpg",
    badge: "New",
  },
  {
    id: 5,
    name: "Grifo",
    description: "Night lamp",
    price: 1500000,
    image: "/images/products/grifo.jpg",
  },
  {
    id: 6,
    name: "Muggo",
    description: "Small mug",
    price: 150000,
    image: "/images/products/muggo.jpg",
    badge: "New",
  },
  {
    id: 7,
    name: "Pingky",
    description: "Cute bed set",
    price: 7000000,
    originalPrice: 14000000,
    image: "/images/products/pingky.jpg",
    badge: "-50%",
  },
  {
    id: 8,
    name: "Potty",
    description: "Minimalist flower pot",
    price: 500000,
    image: "/images/products/potty.jpg",
    badge: "New",
  },
];

export default products;
